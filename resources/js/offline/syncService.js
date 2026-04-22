import { db } from './database';
import axios from 'axios';

/**
 * Safari Sales OS â€” Offline Sync Service
 *
 * Processes the local sync_queue when connectivity is restored,
 * pushing pending creates/updates/deletes to the server.
 */
class SyncService {
    constructor() {
        this.isSyncing = false;
        this.syncInterval = null;
        this.listeners = [];
    }

    /**
     * Start periodic sync (every 30 seconds when online)
     */
    start(intervalMs = 30_000) {
        this.sync(); // immediate first pass
        this.syncInterval = setInterval(() => {
            if (navigator.onLine) this.sync();
        }, intervalMs);

        window.addEventListener('online', () => this.sync());
    }

    stop() {
        if (this.syncInterval) clearInterval(this.syncInterval);
    }

    /**
     * Add callback for sync events
     */
    on(event, cb) {
        this.listeners.push({ event, cb });
    }

    emit(event, payload) {
        this.listeners
            .filter((l) => l.event === event)
            .forEach((l) => l.cb(payload));
    }

    /**
     * Enqueue a local change for later upload
     */
    async enqueue(entityType, entityId, action, payload) {
        await db.sync_queue.add({
            entity_type: entityType,
            entity_id: entityId,
            action, // create | update | delete
            payload: JSON.stringify(payload),
            retries: 0,
            created_at: new Date().toISOString(),
        });
    }

    /**
     * Process all pending items in the sync queue
     */
    async sync() {
        if (this.isSyncing || !navigator.onLine) return;
        this.isSyncing = true;
        this.emit('sync:start', null);

        const pending = await db.sync_queue.toArray();
        let successCount = 0;
        let failCount = 0;

        for (const item of pending) {
            try {
                await this._processItem(item);
                await db.sync_queue.delete(item.id);
                await db.sync_log.add({
                    synced_at: new Date().toISOString(),
                    entity_type: item.entity_type,
                    entity_id: item.entity_id,
                    status: 'success',
                });
                successCount++;
            } catch (err) {
                await db.sync_queue.update(item.id, {
                    retries: item.retries + 1,
                });
                failCount++;
            }
        }

        this.isSyncing = false;
        this.emit('sync:done', { successCount, failCount });
    }

    async _processItem(item) {
        const payload = JSON.parse(item.payload);
        const url = `/api/sync/${item.entity_type}`;

        switch (item.action) {
            case 'create':
                await axios.post(url, payload);
                break;
            case 'update':
                await axios.put(`${url}/${item.entity_id}`, payload);
                break;
            case 'delete':
                await axios.delete(`${url}/${item.entity_id}`);
                break;
            default:
                throw new Error(`Unknown action: ${item.action}`);
        }
    }

    /**
     * Pull server data and hydrate local IndexedDB
     */
    async pull(table, apiEndpoint) {
        if (!navigator.onLine) return;
        const { data } = await axios.get(apiEndpoint);
        await db[table].bulkPut(data.data ?? data);
    }
}

export const syncService = new SyncService();
export default syncService;

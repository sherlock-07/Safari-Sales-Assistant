import Dexie from 'dexie';

/**
 * Safari Sales OS â€” Offline IndexedDB Schema (Dexie.js)
 *
 * Tables follow the same structure as the server-side MySQL database
 * to allow seamless sync when connectivity is restored.
 */
export const db = new Dexie('SafariSalesOS');

db.version(1).stores({
    // â”€â”€â”€ Auth â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    auth_session: '++id, user_id, token, expires_at',

    // â”€â”€â”€ Destinations â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    destinations: '++id, name, country, region, status, [country+region]',
    destination_packages: '++id, destination_id, name, duration_days, base_price, status',
    itineraries: '++id, package_id, day_number, title',
    itinerary_items: '++id, itinerary_id, time, activity_type',

    // â”€â”€â”€ Clients / CRM â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    clients: '++id, first_name, last_name, email, phone, country, status, assigned_agent_id, *tags',
    client_notes: '++id, client_id, agent_id, synced',
    client_interactions: '++id, client_id, agent_id, interaction_type, date',

    // â”€â”€â”€ Quotations â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    quotations: '++id, client_id, agent_id, package_id, status, total_price, synced, created_at',
    quotation_items: '++id, quotation_id, item_type, item_id, quantity, unit_price',

    // â”€â”€â”€ Bookings â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    bookings: '++id, client_id, quotation_id, agent_id, status, departure_date, return_date, synced',
    booking_travelers: '++id, booking_id, passport_number',
    booking_payments: '++id, booking_id, amount, method, status, synced',

    // â”€â”€â”€ Operations / Field â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    safaris: '++id, booking_id, guide_id, vehicle_id, status, start_date, end_date',
    guides: '++id, first_name, last_name, specialization, availability_status',
    vehicles: '++id, registration, type, capacity, status',
    accommodations: '++id, name, location, type, star_rating, price_per_night',
    safari_accommodations: '++id, safari_id, accommodation_id, check_in, check_out',

    // â”€â”€â”€ Sync Queue â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    sync_queue: '++id, entity_type, entity_id, action, payload, retries, created_at',
    sync_log: '++id, synced_at, entity_type, entity_id, status',
});

export default db;

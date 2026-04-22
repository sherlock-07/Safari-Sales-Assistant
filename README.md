<p align="center">
  <img src="public/assets/logo_master.png" width="120" alt="Safari Sales OS Logo">
</p>

# Safari Sales Operating System (OS) 🦁

> **The Industry-Standard CRM & Logistics Hub for Elite Safari Operators.**

Welcome to the **Safari Sales OS**, a mission-critical platform engineered for high-end safari agencies. From the Serengeti to the Maasai Mara, this OS provides unyielding efficiency in the most challenging terrain on Earth.

---

## 🛠️ The Technology Stack

Built on a "Wild-First" architecture, our stack ensures reliability in zero-signal environments.

- **Backend**: [Laravel 11+](https://laravel.com) (PHP 8.2+)
- **Frontend**: [React 19](https://react.dev) with [Inertia.js](https://inertiajs.com)
- **UI Engine**: [Bootstrap 5](https://getbootstrap.com) (Customized via Sass)
- **Offline Core**: [Dexie.js](https://dexie.org) (IndexedDB) for local data persistence
- **PWA Engine**: [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)
- **Bundler**: [Vite 8](https://vitejs.dev) (Rolldown)

---

## 🏗️ Architectural Core

### 1. Offline-First Design (Wild Mode)
Understanding that safari operators often work in remote "black zones," the system uses a **Dexie.js** layer to cache critical mission data (Itineraries, Guest Profiles, Quotes) locally.
- **Background Sync**: Automatic delta-syncing when a node reconnects to a field signal.
- **Local Persistence**: Data remains available even if the browser is closed or the device is rebooted.

### 2. Design System: Forest & Savanna
The UI is built on a custom **Sass-based Bootstrap** theme designed for low eye-strain in high-glare field environments.
- **Palette**: Midnight Obsidian (`#050C0A`), Savannah Sun (`#D4A84B`), Bone Sand (`#F1EDE4`).
- **Typography**: Inter (UI) and Syne (Brand).

---

## 🚀 Environment Setup

### 1. Prerequisites
- PHP 8.2+
- Node.js 20+
- MySQL 8+
- Composer & NPM

### 2. Physical Installation
```bash
# 1. Clone & Install Dependencies
composer install
npm install

# 2. Environment Configuration
# Copy .env.example to .env and configure your safari_db
php artisan key:generate
php artisan storage:link

# 3. Database Migration & Seed (Test Data)
php artisan migrate --seed

# 4. Launch Development Node
npm run dev
php artisan serve
```

---

## 📂 Core Modules

- **Expedition Control**: Real-time management of active safaris and guide assignments.
- **Guest CRM**: Hyper-personalized guest profiles including dietary needs, medical history, and previous sightings.
- **Lightning Quotations**: Multi-currency pricing engine that handles seasonally fluctuating lodge rates.
- **Fleet & Lodge Hub**: Logistics management for Land Rovers and accommodation availability.

---

## 🤝 For Co-Developers

### Commit Standards
We follow a mission-inspired commit structure:
- `feat: [Module]` - New capabilities
- `fix: [Node]` - Resolving runtime errors
- `refactor: [Infrastructure]` - Structural changes (e.g., Bootstrap migration)

### PWA Development
When testing PWA features, ensure you are running the application over HTTPS (or localhost) and monitor the Service Worker status in the browser DevTools.

---

<p align="center">
  Built for the brave. Designed for the wild.<br/>
  <b>© 2026 Safari Sales Operating System.</b>
</p>

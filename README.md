# Capera — FX & Stablecoin Payments Platform

A responsive foreign exchange (FX) web application with stablecoin payin/payout support. Built with Nuxt 3, Vue 3, Pinia, and Tailwind CSS.

![Nuxt 3](https://img.shields.io/badge/Nuxt-3.x-00DC82?style=flat-square&logo=nuxt.js)
![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?style=flat-square&logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=flat-square&logo=tailwind-css)

---

## Setup & Installation

```bash
# Clone the repository
git clone https://github.com/your-username/capera.git
cd capera

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:3000`.

---

## Architecture Overview

### Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Nuxt 3 | SSR-ready Vue framework with file-based routing and auto-imports |
| UI Framework | Vue 3 (Composition API) | Reactive, performant, TypeScript-first |
| State Management | Pinia | Official Vue store with devtools integration and type safety |
| Styling | Tailwind CSS | Utility-first CSS with design token consistency |
| Backend | Nitro (Nuxt Server) | Zero-config API layer with hot reload |
| Utilities | VueUse | Composable utilities (debounce, click-outside, etc.) |

### Folder Structure

```
capera/
├── assets/css/              # Global styles, Tailwind layers
├── components/
│   ├── ui/                  # Reusable primitives (Button, Input, Modal, etc.)
│   ├── layout/              # App shell (Header, Sidebar)
│   ├── dashboard/           # Dashboard-specific components
│   ├── quote/               # Quote/convert flow components
│   ├── history/             # Transaction history components
│   └── transaction/         # Transaction flow components
├── composables/             # Vue composables (shared logic)
├── layouts/                 # Nuxt layouts
├── pages/                   # File-based routing
│   ├── index.vue            # FX Dashboard
│   ├── convert.vue          # Quote & Convert flow
│   ├── send.vue             # Transaction/Send flow
│   └── history.vue          # Transaction history
├── plugins/                 # Nuxt plugins
├── server/
│   ├── api/                 # Nitro API endpoints
│   │   ├── currencies/      # Currency listing
│   │   ├── rates/           # Exchange rate endpoints
│   │   ├── quotes/          # Quote generation
│   │   └── transactions/    # Transaction CRUD
│   ├── data/                # JSON data stores (simulated DB)
│   └── utils/               # Server-side utilities
├── services/                # API abstraction layer
│   ├── api.ts               # Base HTTP client
│   ├── ratesService.ts      # Rates API service
│   ├── quoteService.ts      # Quote API service
│   └── transactionService.ts # Transaction API service
├── stores/                  # Pinia stores
│   ├── rates.ts             # Exchange rates state
│   ├── quote.ts             # Quote flow state
│   ├── transaction.ts       # Transaction state
│   └── notification.ts      # Toast notification state
├── types/                   # TypeScript type definitions
└── utils/                   # Shared utilities
    ├── constants.ts          # App-wide constants
    ├── formatters.ts         # Currency/date formatting
    └── validators.ts         # Form validation logic
```

### Key Architecture Decisions

#### 1. Separation of Concerns

The project enforces a strict layered architecture:

- **Server Layer** (`server/`) — Nitro API endpoints handle data access, rate simulation, fee calculation. No business logic in the client.
- **Service Layer** (`services/`) — Thin abstraction over `$fetch` providing typed API methods. This layer can be swapped to point at a real backend without touching UI code.
- **Store Layer** (`stores/`) — Pinia stores manage application state, handle loading/error states, and coordinate between services and UI.
- **Component Layer** (`components/`) — Organized by domain (dashboard, quote, history) with shared primitives in `ui/`.

#### 2. API Abstraction

All HTTP calls go through `services/api.ts`, which wraps Nuxt's `$fetch`. This makes it trivial to:
- Add auth headers globally
- Swap the base URL for a real API
- Add request/response interceptors
- Mock during testing

#### 3. Rate Simulation

Exchange rates are stored as base values in `server/data/rates.json`. The server utility applies small random fluctuations on each request to simulate real-time market data. The dashboard auto-refreshes every 30 seconds.

#### 4. Quote Expiry

Quotes have a 120-second TTL. The store manages a countdown timer and automatically expires quotes, prompting the user to request a fresh rate.

#### 5. Component Design

All UI primitives (`AppButton`, `AppInput`, `AppModal`, etc.) are designed to be:
- Fully typed with props interfaces
- Accessible (labels, ARIA, focus management)
- Animated with Tailwind + CSS transitions
- Composable via slots for custom content

---

## Features

### FX Dashboard
- Live exchange rate cards with 24h change indicators
- Filterable tabs: Popular, Fiat, Stablecoin
- Auto-refresh every 30 seconds with live indicator
- Quick convert widget with real-time calculation
- Recent transaction activity feed
- Summary statistics

### Quote Flow
- Source/target currency selection with searchable dropdown
- Real-time exchange rate display
- Fee breakdown (transfer fee, FX markup, network fee)
- 120-second expiry countdown with visual progress bar
- Expired quote handling with refresh prompt

### Transaction Flow
- Multi-step form with progress indicator
- Bank transfer and wallet address recipient types
- Form validation with inline error messages
- Confirmation screen with full transfer summary
- Success/failure states with transaction reference
- Toast notifications for status updates

### Transaction History
- Sortable transaction list with status badges
- Search by reference number or recipient name
- Filter by status (pending, processing, completed, failed, cancelled)
- Filter by currency
- Paginated results
- Empty state with call-to-action

### Supported Currencies

**Fiat:** USD, EUR, GBP, NGN, KES, GHS, ZAR, CAD, AUD

**Stablecoins:** USDT (Tether), USDC (USD Coin), DAI

---

## Design System

### Colors
- **Primary:** `#1C5210` (dark) → `#3BAB22` (bright green)
- **Background:** `gray-50`
- **Cards:** White with subtle borders and shadows

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 300–800

### Animations
- Page transitions (fade + translate)
- Card hover effects (shadow + lift)
- Dropdown open/close animations
- Toast slide-in/out
- Loading skeletons with shimmer
- Step indicator transitions
- Countdown progress bar

---

## Performance Considerations

- Auto-imports reduce bundle size (tree-shaking)
- Nitro server routes are edge-ready
- Rate polling uses `setInterval` with proper cleanup
- Debounced search input prevents excessive API calls
- Skeleton loaders provide perceived performance
- CSS transitions instead of JS animations where possible

---

## Development

```bash
# Run development server
npm run dev

# Type checking
npx nuxi typecheck

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## License

MIT

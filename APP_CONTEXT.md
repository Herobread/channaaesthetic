# Application Context: Channa Aesthetic

## 1. Tech Stack & Runtime
- **Runtime & Package Manager**: Bun (`bun@1.2.14`), Node.js (v20+) compatible
- **Framework**: Next.js 16 (App Router), React 19
- **Styling**: Tailwind CSS v4, PostCSS, clsx, tailwind-merge
- **UI Components**: Base UI (`@base-ui/react`), Lucide React icons, Embla Carousel
- **State Management**: Zustand v5 (persisted to `localStorage` via middleware)
- **Data Fetching**: TanStack React Query v5 (client-side query cache for locations and treatments)
- **Forms & Validation**: React Hook Form, Zod, `@hookform/resolvers`
- **Payments & Appointments**: Square SDK (`square` v45.1.0), Square Web Payments SDK (`@square/web-sdk`, `react-square-web-payments-sdk`)

## 2. Routes & Architecture

### Web Pages (`app/`)
- `/` (`app/page.tsx`): Landing page featuring clinic intro, Harley Street-trained specialist credentials, and direct booking CTA.
- `/book` (`app/book/page.tsx`): Treatment selection catalog with category tabs, keyword search, variation selector, and treatment cart.
- `/book/datetime` (`app/book/datetime/page.tsx`): Date and time slot picker querying live Square availability for selected services and location.
- `/book/details` (`app/book/details/page.tsx`): Patient details form (name, email, phone, medical notes) with Zod validation. Commits free bookings directly or redirects to payment.
- `/book/pay-deposit` (`app/book/pay-deposit/page.tsx`): Deposit payment screen embedding Square Web SDK card input to tokenize payment credentials.
- `/success/[uid]` (`app/success/[uid]/page.tsx`): Booking confirmation page displaying appointment time in Europe/London timezone, clinic address, and pre-treatment instructions (protected by `booking_session` cookie).

### API Routes (`app/api/`)
- `GET /api/locations`: Fetches active clinic locations via `square.locations.list()`.
- `GET /api/treatments`: Queries Square Catalog (`ITEM`, `CATEGORY`, `IMAGE`, `CUSTOM_ATTRIBUTE_DEFINITION`) to extract services, variations, and deposit attributes.
- `POST /api/slots`: Resolves team members and queries `square.bookings.searchAvailability()` with multi-segment filters for combined services.
- `POST /api/bookings`: Performs pre-flight availability check, calculates server-verified deposit, resolves/creates Square Customer, processes Square Order and Payment, creates Square Booking, executes safety refund on commit failure, and sets session cookie.

## 3. Integrations & State
- **Square API & Web SDK**: Single source of truth for catalog items, clinic locations, practitioners, availability slots, customer records, deposit payments, and booking appointments.
- **Database**: None. No external database or SQL store (Drizzle directory is present but unused; all state is hosted in Square).
- **Client State**:
  - `useAppStore`: Persists `selectedLocationId`.
  - `useCartStore` (`useCart`): Persists selected treatments, variations, and quantities (24-hour TTL, max 180 min session limit).
  - `useBookingFlowStore`: Stores selected slot, slot timestamp (15 min freshness hold), and patient form inputs.
- **Environment Variables**:
  - `NEXT_PUBLIC_SITE_URL`: Application base URL.
  - `SQUARE_ENVIRONMENT`: `sandbox` or `production`.
  - `SQUARE_ACCESS_TOKEN`: Server-side secret token for Square API.
  - `NEXT_PUBLIC_SQUARE_APP_ID`: Client-side Square application ID for Web Payments SDK.
  - `LOCATION_ID`: Default/active Square clinic location ID.
  - `DEFAULT_DEPOSIT_GBP`: Fallback deposit amount in GBP (defaults to 30 if unset).

## 4. Local Development & Testing
- **Prerequisites**: Ensure `.env.development.local` or `.env.production.local` is present with valid Square credentials.
- **Development**:
  - `bun run dev`: Starts Next.js dev server with `.env.development.local`.
  - `bun run dev:prod`: Starts Next.js dev server with `.env.production.local`.
- **Build & Run**:
  - `bun run build`: Builds Next.js production bundle using `.env.production.local`.
  - `bun run start`: Starts production server.
- **Utility Scripts**:
  - `bun run clone-prod`: Clones production catalog items to sandbox (`scripts/clone-prod-to-sandbox.ts`).
  - `bun run import-prod`: Imports procedure CSV data to production (`scripts/import-procedures-to-prod.ts`).
- **Testing & Verification**:
  - Automated tests: None configured.
  - Type checking: Run `bun x tsc --noEmit`.
  - Manual flow verification: Test full journey through `/` -> `/book` -> `/book/datetime` -> `/book/details` -> `/book/pay-deposit` -> `/success/[uid]`.

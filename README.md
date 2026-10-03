# 📖 ATHENAEUM | Interactive Premium Bookstore

A production-grade, highly aesthetic Interactive Bookstore web application built with **React 18**, **Vite**, **React Router v6**, and **Redux Toolkit**. Designed with an elevated bookish sanctuary aesthetic featuring warm tones, Playfair Display typography, responsive layouts, real-time debounced search, granular catalog filtering, persistent cart & wishlist, multi-step checkout, and mock authentication.

---

## 🌟 Key Features

### 1. Home (`/`)
- **Hero Section**: Prominent search bar with debounced autosuggest, curated badge, key metrics strip, and hero book presentation.
- **Category Shortcuts**: Interactive category cards with hover lift animations.
- **Horizontal Carousels**: Dedicated scrollable carousels for *Featured Manuscripts*, *Weekly Bestsellers*, and *New Arrivals*.
- **Trust Strip**: Complimentary express shipping on orders over $50, 30-day effortless returns, and secure checkout indicators.
- **Newsletter**: Interactive dispatch club subscription with coupon reward (`WELCOME10`).

### 2. Catalog & Book Listing (`/books`)
- **Responsive Grid**: 2 columns on mobile, 3 on tablet, 4 on desktop, with an instant toggle for List view.
- **Instant Search**: Real-time debounced keyword search by title or author.
- **Granular Filters**: Category selection, interactive price range slider ($10–$60), minimum star rating, and in-stock toggle.
- **Mobile Filter Drawer**: Slide-up bottom sheet filter drawer on handheld devices.
- **Active Filter Chips**: Clickable chips for active criteria with one-click "Clear All".
- **Sorting**: Curator's Picks, Price (Low to High), Price (High to Low), Highest Rated, Title A-Z, Newest Editions.
- **URL Synchronization**: All filter parameters persist in URL query parameters (`searchParams`) for easy bookmarking and shareability.
- **Skeleton Loaders**: Shimmer placeholder cards that mirror the card layout during load.

### 3. Book Details (`/books/:id`)
- **Dual-Column Layout**: High-resolution book cover with hover zoom and sticky purchase column.
- **Breadcrumbs & Ratings**: Dynamic hierarchy navigation and star ratings.
- **Expandable Synopsis**: "Read more" toggle for detailed editorial summaries.
- **Volume Specs Table**: Publication year, ISBN-13, language, publisher, and page count.
- **Interactive Tabs**: Editorial Description, Technical Specifications, and Customer Reviews with an active "Leave a Review" form.
- **Stock Limit Steppers**: Prevents adding more than the available inventory.
- **Instant Buy Now**: Adds to cart and redirects straight to checkout.
- **Mobile Sticky Bottom Bar**: Persistent action bar with price and "Add to Bag".
- **Related Books Carousel**: "You May Also Like" recommendations.

### 4. Reading Bag & Shopping Cart (`/cart`)
- **Dual Experience**: Slide-in mini-cart drawer accessible anywhere in the app, plus a dedicated full cart page.
- **Interactive Steppers**: Inline quantity adjustment and inventory cap enforcement.
- **Safe Removal with Undo**: Removing items triggers a toast with an interactive **"Undo"** action.
- **Saved for Later**: Move items between the active bag and a saved wishlist stash.
- **Free Shipping Progress Meter**: Real-time progress bar toward the $50 threshold.
- **Promo Codes**: Validates coupon codes (e.g. `WELCOME10` for 10% off, `BOOKWORM20` for 20% off).

### 5. Multi-Step Checkout (`/checkout`)
- **Progress Stepper**: Step 1 (Shipping Address) ➔ Step 2 (Payment Method) ➔ Step 3 (Review & Place Order).
- **Inline Blur Validation**: Instant human-friendly validation for email, phone format, and postal codes with green checkmarks.
- **Payment Gateway Simulation**: Mock Credit Card with live formatting, PayPal Express, and Cash on Delivery.
- **Form Persistence**: Preserves user input when navigating backward through checkout steps.

### 6. Order Confirmation (`/order-success`)
- **Celebratory Confetti**: Lightweight particle animation on order placement.
- **Order Reference**: Generates unique tracking ID (e.g. `ATH-89241`).
- **Estimated Delivery**: Calculates real delivery arrival dates with express status.

### 7. Bonus Features
- **User Authentication**: Mock Registration and Sign In with demo credentials autofill (`jane@example.com` / `password123`).
- **Protected Routes**: `/checkout` and `/orders` require authenticated sessions.
- **Wishlist (`/wishlist`)**: Heart toggle on all cards with dedicated saved view.
- **Order History (`/orders`)**: Persistent log of all past completed orders.
- **Dark Mode**: High-contrast dark theme adhering to `prefers-color-scheme` and toggleable in the header.

---

## 🎨 Design Decisions & Tokens

### Palette
- **Primary Brand**: Deep Forest Green (`#1b3b36` light / `#34d399` dark) — evokes leather bindings and scholarly libraries.
- **Accent Brand**: Warm Amber (`#d97706` light / `#fbbf24` dark) — gives high-contrast CTAs and warm star ratings.
- **Surfaces**: Warm parchment off-white (`#fbf9f5`) and crisp paper white (`#ffffff`).
- **Typography**: 
  - Headings: `Playfair Display` (Classic editorial serif)
  - Body: `Inter` (Legible, modern humanist sans-serif)

---

## 🛠️ Tech Stack

- **Frontend**: React 18 (Functional Components, Hooks, Custom Hooks)
- **Tooling**: Vite 5
- **Routing**: React Router v6 (Data route patterns, protected routes, scroll restoration)
- **State Management**: Redux Toolkit (Slices for Books, Cart, Filters, Orders, Auth, Wishlist, UI)
- **Styling**: Vanilla CSS Design Tokens (CSS Variables, responsive breakpoints, zero runtime overhead)
- **Testing**: Vitest + React Testing Library + jsdom
- **Animation**: CSS Keyframes + canvas-confetti

---

## 📂 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx
│   ├── books/
│   │   ├── BookCard.jsx / BookCard.css
│   │   ├── BookCarousel.jsx / BookCarousel.css
│   │   ├── BookGrid.jsx / BookGrid.css
│   │   ├── FilterPanel.jsx / FilterPanel.css
│   │   └── SearchBar.jsx / SearchBar.css
│   ├── cart/
│   │   └── CartItem.jsx / CartItem.css
│   ├── checkout/
│   │   ├── OrderSummaryCard.jsx / OrderSummaryCard.css
│   │   ├── PaymentStep.jsx
│   │   ├── ReviewStep.jsx
│   │   └── ShippingStep.jsx
│   ├── common/
│   │   ├── Badge.jsx / Badge.css
│   │   ├── Breadcrumbs.jsx / Breadcrumbs.css
│   │   ├── Button.jsx / Button.css
│   │   ├── Drawer.jsx / Drawer.css
│   │   ├── ErrorBoundary.jsx
│   │   ├── Input.jsx / Input.css
│   │   ├── Modal.jsx / Modal.css
│   │   ├── Rating.jsx / Rating.css
│   │   ├── Skeleton.jsx / Skeleton.css
│   │   └── ToastContainer.jsx / ToastContainer.css
│   └── layout/
│       ├── Footer.jsx / Footer.css
│       ├── MiniCartDrawer.jsx / MiniCartDrawer.css
│       ├── Navbar.jsx / Navbar.css
│       └── QuickViewModal.jsx / QuickViewModal.css
├── data/
│   └── books.js
├── hooks/
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── pages/
│   ├── Auth.css
│   ├── BookDetails.jsx / BookDetails.css
│   ├── BookListing.jsx / BookListing.css
│   ├── Cart.jsx / Cart.css
│   ├── Checkout.jsx / Checkout.css
│   ├── Home.jsx / Home.css
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── OrderHistory.jsx / OrderHistory.css
│   ├── OrderSuccess.jsx / OrderSuccess.css
│   ├── Register.jsx
│   └── Wishlist.jsx / Wishlist.css
├── store/
│   ├── index.js
│   └── slices/
│       ├── authSlice.js
│       ├── booksSlice.js
│       ├── cartSlice.js
│       ├── filterSlice.js
│       ├── orderSlice.js
│       ├── uiSlice.js
│       └── wishlistSlice.js
├── styles/
│   ├── global.css
│   └── variables.css
├── tests/
│   ├── BookCard.test.jsx
│   ├── cartSlice.test.js
│   ├── checkoutValidation.test.js
│   ├── filterLogic.test.js
│   └── setup.js
├── utils/
│   ├── formatters.js
│   └── validators.js
├── App.jsx
└── main.jsx
```

---

## 🚀 Installation & Localhost Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Launch the development server**:
   ```bash
   npm run dev
   ```

3. **Open the browser**:
   Navigate to the local dev server link:
   ```
   http://localhost:5173/
   ```

4. **Run Unit & Integration Tests**:
   ```bash
   npm test
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🌐 Deployment (Vercel & Netlify)

### Vercel
Configuration file [`vercel.json`](file:///c:/Users/Koti%20Reddy/OneDrive/Pictures/Desktop/Interactive%20BookStore/vercel.json) is included to handle Single Page Application (SPA) routing:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify
Configuration file [`public/_redirects`](file:///c:/Users/Koti%20Reddy/OneDrive/Pictures/Desktop/Interactive%20BookStore/public/_redirects) is included:
```
/*    /index.html   200
```

---

## 📜 Suggested Git Commit History

```
commit 1: chore: initialize React 18 + Vite project with design tokens and styling reset
commit 2: feat: implement curated books dataset with 24 volumes across 6 categories
commit 3: feat: configure Redux Toolkit store with books, cart, filter, orders, and auth slices
commit 4: feat: build reusable UI primitives (Button, Input, Badge, Rating, Modal, Drawer, Toast)
commit 5: feat: implement sticky Navbar with live autosuggest search and footer with trust strip
commit 6: feat: build Home page with hero banner, category tiles, and book carousels
commit 7: feat: implement BookListing page with real-time filters, sorting, and URL query sync
commit 8: feat: implement BookDetails page with zoom cover, stock limits, and reviews tabs
commit 9: feat: build Cart page and slide-in MiniCartDrawer with free shipping tracker
commit 10: feat: implement multi-step Checkout with inline validation and OrderSuccess celebration
commit 11: feat: add mock authentication, protected routes, and order history tracking
commit 12: test: add unit and integration test suites for cart, filtering, BookCard, and validation
```

---

## ✅ UX Checklist Verification

- [x] Responsive layout (tested across 360px mobile, 768px tablet, and 1280px+ desktop)
- [x] Warm bookish aesthetic with Playfair Display & Inter typography
- [x] Light and Dark mode toggle with preference persistence
- [x] Debounced search with autosuggest dropdown and `/` hotkey focus
- [x] Multi-criteria sidebar filters with mobile slide-up drawer
- [x] Aspect-ratio locked covers with hover lift and Quick View modal
- [x] Stock limit protection preventing cart over-addition
- [x] Mini-cart drawer + full cart page with Undo toast notification
- [x] Free shipping progress bar ($50 goal)
- [x] Multi-step checkout with on-blur inline validation and checkmarks
- [x] Order confirmation with confetti animation and estimated delivery date
- [x] Error boundary and 404 recovery links
- [x] Accessibility: semantic HTML, ARIA roles, skip-to-content link, focus rings

# WoodMart — Antigravity Design & E-Commerce Benchmark

A complete minimalist Scandinavian e-commerce storefront built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite** as a real-world showcase of what **Google Antigravity** can design, engineer, and iteratively refine from visual references and plain-language feedback.

---

## Why This Project Exists

Most AI coding demos stop at a static landing page or a toy component. **`antigravity-design-test`** was created to test a harder, practical question:

> *Can Antigravity take a set of real e-commerce UI screenshots and turn them into a cohesive, client-ready storefront—complete with studio imagery, interactive filters, custom animations, dark mega-menus, slide-over drawers, full checkout, and pixel-accurate refinements requested on the fly?*

Every screen, animation curve, and interaction in this repository was built and refined directly in conversation with Antigravity—moving from initial reference screenshots through live visual critique (removing gradients, button shadows, and decorative badges, upgrading drawer list physics, and fixing CSS stacking-context issues with React Portals).

---

## What Antigravity Can Do

This project highlights several core capabilities of **Antigravity** as an agentic engineering and design partner:

- **Reference-to-Production UI Engineering**: Translates uploaded screenshots into structured, responsive React + TypeScript components with consistent typography, spacing, and color tokens—without relying on bloated third-party themes.
- **Bespoke Visual Asset Generation**: Generates cohesive studio product photography and editorial interior imagery and wires them directly into the application so every product card, gallery, and blog post renders cleanly offline.
- **Rapid Aesthetic & UX Iteration**: Responds directly to human design critique in seconds—stripping out generic "AI-looking" tropes (gradients, heavy button glows, sparkle icons, cluttered badges) to match a crisp, flat Scandinavian design language.
- **Custom Interaction & Motion Design**: Implements tailored CSS & React animations from scratch, including:
  - Off-canvas slide-over Cart and Wishlist drawers with staggered cascade item entrances, CSS Grid (`1fr -> 0fr`) row collapse on removal, directional rolling quantity counters, and striped free-shipping progress bars.
  - Full-screen dark product search overlay (`Ctrl+K`) with instant live filtering.
  - Multi-column dark header mega-menus with smooth drop-in transitions.
  - Full-screen pure-black image zoom lightbox (rendered via React Portal) with 1-click `2x` zoom, drag-to-pan, mouse-wheel zoom, native fullscreen toggle, keyboard navigation, and directional slide transitions.
- **End-to-End Verification & Debugging**: Runs TypeScript type-checking (`tsc -b`), production bundling (`vite build`), asset path verification, and root-cause debugging (such as identifying and fixing sticky-header stacking-context overlaps) automatically.

---

## Storefront Features

### Pages & Flows
- **Home Page (`src/pages/HomePage.tsx` & `src/components/HeroShowcase.tsx`)**: Full-bleed Scandinavian living room hero with interactive Shop-the-Look room pins, trust pillars, Featured Categories bento grid, tabbed Featured Products showcase (`All Featured`, `Best Sellers`, `New Arrivals`, `On Sale`), craftsmanship spotlight, journal stories, and newsletter signup.
- **Shop Catalog (`src/pages/ShopPage.tsx`)**: Interactive sidebar filtering by category, price range slider, color swatch with live counts, searchable brand filter (`ALESSI`, `eva solo`, `FLOS`, `KLÖBER`, `RÖSHULTS`, `HAY`), product status (`On sale`, `In stock`), and Top Rated sidebar items—paired with grid/list view toggles (`1 / 2 / 3 / 4` columns), per-page switcher (`9 / 12 / 18 / 24`), and an animated sorting dropdown.
- **Product Details (`src/pages/ProductDetailPage.tsx` & `src/components/ImageZoomLightbox.tsx`)**: Vertical thumbnail rail, main studio view with fullscreen zoom/pan lightbox, color swatch variant switching, pill quantity stepper, Compare / Wishlist / Size Guide actions, centered product tabs (`Description`, `Additional Information`, `Reviews` with live review submission, `About Brand`, `Shipping & Delivery`), and a `"You may also like..."` carousel.
- **Checkout (`src/pages/CheckoutPage.tsx`)**: Dashed free-shipping progress banner, `BILLING DETAILS` pill-input form with custom animated `Country / Region` dropdown, live order summary with inline editable item quantities, shipping method selector (`Flat rate` / `Local pickup`), animated payment method panels (`Direct bank transfer`, `Cheque Payment`, `Cash on delivery`, `Credit / Debit Card`), promo code support, and order confirmation receipt.
- **Header, Overlays & Footer (`src/components/Header.tsx`, `src/components/StoreOverlays.tsx`, `src/components/Footer.tsx`)**: Dark header with multi-column dark mega-menus (`SHOP`, `BLOG`, `PAGES`, `ELEMENTS`), fullscreen dark search overlay, dark slide-over Shopping Cart & Wishlist drawers, Quick View modal, side-by-side Product Compare dialog, Dimensions & Fit Guide, Login / Register dialog, Blog Reader dialog, brand logo strip, and 5-column dark footer.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling & Motion**: Tailwind CSS v4, custom CSS keyframes, `@base-ui/react` primitives
- **Icons**: `lucide-react`
- **Fonts**: Plus Jakarta Sans (headings & UI) + Lato (body)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Type-check and build for production
npm run build
```

### Handy Shortcuts & Demo Codes
- **Quick Search**: Press `Ctrl + K` (or `Cmd + K`) anywhere to open the fullscreen dark search overlay.
- **Image Lightbox Controls**: Click any product detail photo to open fullscreen zoom; use `←` / `→` to browse, click or scroll to zoom `2x`, drag to pan, and press `Esc` to close.
- **Demo Promo Codes**: Enter `WOOD20` (20% off) or `NORDIC10` (10% off) on the Checkout page.

---

## Project Structure

```text
public/
  images/                  # Generated studio product & interior photography
src/
  components/
    BrandLogos.tsx         # WoodMart emblem & monochrome/colored brand wordmarks
    Footer.tsx             # Brand strip, 5-column dark footer, payment badges
    Header.tsx             # Sticky dark header & multi-column dark mega-menus
    HeroShowcase.tsx       # Full-bleed interior hero with interactive hotspots
    ImageZoomLightbox.tsx  # Portal-mounted fullscreen zoom/pan photo lightbox
    ProductCard.tsx        # Studio product card with hover actions & swatches
    StoreOverlays.tsx      # Dark Search, Cart/Wishlist drawers, modals & toasts
  context/
    StoreContext.tsx       # Global cart, wishlist, compare, auth, filter & route state
  data/
    catalog.ts             # Curated Scandinavian products, brands, blog & promos
  pages/
    HomePage.tsx           # Editorial home storefront
    ShopPage.tsx           # Filterable & sortable product catalog
    ProductDetailPage.tsx  # Single product showcase, tabs & related carousel
    CheckoutPage.tsx       # Billing, shipment, payment & order confirmation
```

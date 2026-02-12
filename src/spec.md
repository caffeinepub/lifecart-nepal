# Specification

## Summary
**Goal:** Build the LifeCart Nepal online storefront with a consistent Nepal-inspired retail theme, large synthetic marketplace catalog, core shopping flow, site-wide 60% off promotion, worldwide delivery messaging, manual payment instructions (eSewa/PayPal) with reference capture, and WhatsApp click-to-chat contact.

**Planned changes:**
- Create and apply a cohesive storefront UI theme (warm Nepal-inspired palette; consistent header/footer, typography, buttons, cards) with “LifeCart Nepal” in header and page title metadata.
- Implement core pages and navigation: Home, Categories, Product Listing (filters/search/sort), Product Details, Cart, Checkout, Order Confirmation, Shipping/Delivery, Returns, Contact.
- Add a site-wide “60% off on all products” promo banner and show compare-at vs discounted pricing on product cards and product details.
- Display “We deliver worldwide” messaging (notably on Home and Checkout) and add a Shipping/Delivery page linked from the footer.
- Backend (single Motoko actor): add catalog and order data models plus APIs for listing categories, listing products by category with pagination, product detail by ID, and keyword search (including id/title/category/description/comparePrice/price/image references).
- Seed at least 10,000 synthetic products across a broad category hierarchy using license-safe placeholder images; keep product lists performant via pagination/infinite loading.
- Frontend browsing UX: search, category filtering, price sorting, and pagination/infinite loading using React Query.
- Implement cart and checkout flow collecting customer + shipping details; create orders in backend with status “Pending Payment”.
- Add payment method selection (eSewa/PayPal), show payment instructions using eSewa 9707119897 and PayPal rewal1242@gmail.com, and capture a payment reference/transaction id saved to the order.
- Add WhatsApp “Chat on WhatsApp” click-to-chat link for 9707119897 in header/footer and Contact page.
- Add and use static branding assets (logo + hero/banner) served from the frontend static assets folder (not via backend).

**User-visible outcome:** Users can browse a large marketplace-style catalog with search/filter/sort, see a site-wide 60% off promotion with discounted pricing, add items to cart, complete checkout to create an order with payment instructions (eSewa/PayPal) and submit a payment reference, view worldwide delivery info, and contact the store via WhatsApp link.

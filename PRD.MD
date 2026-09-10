# Product Requirements Document (PRD) - EQUALS Catalogue Website

## 1. Project Overview
**Project Name:** EQUALS Catalogue Website
**Client/Brand:** EQUALS (Clothing Brand)
**Platform:** Web (Responsive: Mobile & Desktop)
**Tech Stack:** Next.js (Frontend), Supabase (Backend/Database)
**Description:**
EQUALS requires a website that functions as a product catalogue. Due to budget constraints at this stage, the website will not have native e-commerce features (shopping cart, payment gateway, shipping calculation). The main goal is to provide a shopping experience (look & feel) similar to a professional e-commerce site, but the purchase conversion will be redirected out of the platform to marketplaces (Shopee, Tokopedia) or WhatsApp.

## 2. Goals & Objectives
- **Increase Brand Awareness:** Present the EQUALS brand identity professionally through an official website.
- **Centralize Product Information:** Serve as a central hub for the latest product catalogue that is easily accessible to customers.
- **Ease of Content Management:** Utilize Supabase so that promo banners and product data can be updated without needing to re-deploy the website (CMS-like experience).
- **Drive Conversions:** Provide an engaging and seamless user interface that leads to clicking purchase buttons to marketplaces/WhatsApp.

## 3. Scope of Work
### In-Scope
- **Homepage:** Featuring dynamic static Hero Banners (images or videos).
- **Product Listing (Catalogue):** Includes a category filter and a search bar functionality handled purely on the frontend. Pagination will also be implemented for future scalability.
- **Product Details Page:** Showcases a product image gallery, product name, description, price, and Call-to-Action (CTA) buttons to Shopee, Tokopedia, or WhatsApp.
- **Backend Integration:** Integrating with Supabase to fetch data. Data entry will be handled manually via Supabase Studio.
- **Responsive Design:** Mobile-first approach.

### Out-of-Scope (Not included in this phase)
- User Authentication (Login/Register for buyers).
- Shopping Cart functionality.
- Payment Gateway (Checkout).
- Shipping and Tracking Management.
- Custom Admin Dashboard (Data entry is strictly via Supabase Studio).
- Product variations display (sizes/colors are not tracked or displayed).

## 4. Database Architecture (Supabase)
This website relies on 4 main tables in Supabase:

1. **`banners`**
   - Used for the Hero Section on the Homepage.
   - **Proposed Fields:** `id`, `media_url` (photo/video), `type` (image/video), `is_active`, `sort_order`. *(No click links required, visual display only).*
   - **Purpose:** Update promos/events without needing a re-deploy.

2. **`categories`**
   - Used to group products.
   - **Proposed Fields:** `id`, `name`, `slug`, `created_at`.
   - **Purpose:** Facilitate product filtering on the frontend.

3. **`products`**
   - The primary data for each clothing product.
   - **Proposed Fields:** `id`, `name`, `slug`, `description`, `price` (mandatory display), `category_id` (foreign key to `categories`), `shopee_link`, `tokopedia_link`, `whatsapp_link`, `created_at`.
   - **Purpose:** Display item details, pricing, and direct users to the correct purchase links.

4. **`product_images`**
   - Holds the image galleries for each product.
   - **Proposed Fields:** `id`, `product_id` (foreign key to `products`), `image_url`, `is_primary` (for the cover image on the catalogue page), `sort_order`.
   - **Purpose:** Display visual aspects of the products from multiple angles.

## 5. User Flow
1. **Homepage:** User lands on the website and sees the latest promotional banners/events (static, non-clickable). User scrolls down to see product collections or categories.
2. **Product Catalogue:** User navigates to the catalogue page. They can use the **Search Bar** to find specific product names, or click a category button (e.g., "T-Shirt", "Jacket"). The product list updates and features **Pagination** to browse through pages.
3. **Product Details:** User clicks on a product and goes to the detail page. User views the image gallery, reads the description, and sees the **price**. (Variation details like size/color are handled on the marketplace).
4. **Purchase:** User clicks the "Buy on Shopee", "Buy on Tokopedia", or "Buy via WhatsApp" button. A new tab opens directing them to the destination platform to complete the transaction.

## 6. Non-Functional Requirements
- **Performance:** Utilize Next.js features (like SSR/ISR/SSG) to ensure lightning-fast load times even when fetching data from Supabase.
- **SEO (Search Engine Optimization):** Dynamic meta tags for each product page (useful for rich previews when links are shared on social media).
- **Media Optimization:** Images and videos from Supabase must be optimized (e.g., using the `next/image` component).

---

## 7. Confirmed Requirements (Finalized Decisions)
- Data will be managed manually via Supabase Studio (no admin dashboard).
- Product sizes/variations will not be displayed.
- A search bar will be included.
- Product prices will be displayed on the platform.
- Pagination will be implemented for the product catalogue.
- Homepage banners are purely for visual display and will not be clickable.

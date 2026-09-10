# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Everyday fashion-conscious consumers looking for versatile, minimalist, and contemporary casual clothing. They browse on mobile and desktop web to discover new drops, explore collections, and make purchases via external channels (Shopee, Tokopedia, WhatsApp).

## Product Purpose
EQUALS is a clothing brand catalogue website designed as an editorial "white-cube" fashion gallery. It delivers a premium, high-end e-commerce browsing experience without the cost and operational overhead of native checkout, payment gateways, or shipping integrations. It centralizes product discovery and drives conversions by routing buyers directly to trusted marketplace channels and direct messaging.

## Positioning
An editorial, gallery-grade visual presentation for an accessible casual fashion brand. Unlike generic marketplace storefronts, EQUALS offers an immersive, uncluttered brand world while keeping the purchasing process frictionless via familiar platforms.

## Operating Context
- Web-first, mobile-responsive layout where browsing predominantly occurs on mobile devices.
- Buyers transition from the catalogue directly to external apps/websites (Shopee, Tokopedia, WhatsApp) to complete transactions.
- Catalogue updates (banners, categories, products, images) are managed directly in Supabase without requiring code rebuilds or redeployments.

## Capabilities and Constraints
- **Catalogue Browsing & Discovery:** Hero section with dynamic visual banners (photo/video), categorized product listings, frontend category filtering, search by product name, and pagination.
- **Product Detail:** Multimodal photo gallery, item name, product description, and display price in IDR.
- **External Conversion Channels:** Direct CTA links per product to Shopee, Tokopedia, and WhatsApp.
- **No Native Checkout:** No shopping cart, no payment gateway, no shipping calculation, and no buyer authentication.
- **No Size/Color Variant Tracking:** Size and color stock availability are managed directly on the destination marketplaces, not within the catalogue database.
- **Language:** English across all user-facing frontend UI.

## Brand Commitments
- **Name:** EQUALS
- **Aesthetic Direction:** Minimalist, editorial fashion gallery ("Farfetch España" style: achromatic palette, zero border radius, zero shadows, pure focus on apparel photography).
- **Tone & Voice:** Understated, confident, uncluttered, and contemporary casual.

## Evidence on Hand
- PRD document: `PRD.MD`
- Design system and visual reference: `design.md`
- Supabase database schema with tables: `banners`, `categories`, `products`, `product_images`
- Existing Next.js codebase (App Router, Tailwind v4).

## Product Principles
1. **The Garment is the Hero:** The interface is the frame, not the picture. Zero decorative chrome or distracting elements compete with the apparel.
2. **Frictionless Bridge to Purchase:** Browsing feels like a cohesive high-end boutique, but every path to purchase directly hands off to the buyer's preferred marketplace or chat.
3. **Decoupled Content Agility:** Promotional events and product catalogue changes update instantly via Supabase without requiring code re-deploys.
4. **Editorial Restraint:** Strict typography hierarchy, deliberate whitespace, and minimal interactions convey brand value through precision rather than excess features.


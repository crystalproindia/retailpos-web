# Free POS Software Landing Page

## Purpose

The `/free-pos-software` page introduces RetailPOS Free 365 as a premium SaaS conversion path for retailers searching for free POS software. The page is designed to convert qualified visitors into the RetailPOS application signup while keeping the public website truthful, technically accurate, and SEO-friendly.

## Route And Canonical

- Route: `/free-pos-software`
- Canonical: `https://retailpos.biz/free-pos-software`
- Signup CTA: `https://app.retailpos.biz/start-free`

The website navigation, homepage, footer, pricing page, products hub, and industries hub link internally to `/free-pos-software`. The app signup URL appears only on the dedicated landing page CTA buttons.

## Positioning

Creative concept: `YOUR STORE'S FIRST 365 DAYS`

Primary H1:

`Free Retail POS Software for 365 Days`

The page explains RetailPOS Free 365 as a first-year retail operating base, not as an exaggerated free trial claim. It uses the current confirmed signup truth: email verification is supported. Mobile OTP is not advertised.

## Truth Boundaries

The page intentionally avoids claims that are not confirmed in the current product state:

- No fake client names, logos, ratings, reviews, testimonials, or statistics.
- No official GSTIN verification claim.
- No automatic GST filing claim.
- No mobile OTP signup claim.
- No invented user, outlet, product, invoice, pricing, cancellation, renewal, or deletion limits.
- No claim that Excel or CSV upload is generally available.
- No claim that multi-outlet is live for every account.
- No invented security certifications, guaranteed uptime, PCI, ISO, GDPR, bank-grade, or military-grade language.

## Page Architecture

Core content lives in `src/data/free-pos-software.ts` and is rendered by `src/app/free-pos-software/page.tsx`.

The landing page includes:

- Hero with signup CTA and explainer CTA.
- RetailPOS Free 365 explanation.
- Day One setup sequence.
- Counter capability overview.
- Industry story panels.
- First-year milestone timeline.
- Before and with RetailPOS comparison.
- Feature clarity table.
- Security and control section.
- CrystalPro regional contact section.
- FAQ section.
- Final conversion CTA.

## SEO

The page includes:

- Metadata through the existing `buildMetadataWithCms` system.
- Canonical path through the existing metadata helper.
- Open Graph image at `/free-pos-og.svg`.
- JSON-LD for breadcrumb, software application, and FAQ content.
- Sitemap entry in `src/app/sitemap.ts`.

## Conversion Journey

Internal links point to `/free-pos-software` from:

- Desktop header CTA.
- Mobile navigation quick links.
- Mobile sticky navigation conversion bar.
- Homepage hero.
- Homepage Free 365 promotional section.
- Footer product links.
- Pricing page.
- Products hub.
- Industries hub.

The direct application signup URL is reserved for landing page conversion buttons.

## Maintenance Notes

Keep frequent business changes out of hardcoded components where possible. If Free 365 limits, eligibility, verification methods, import availability, continuation policy, or multi-outlet rollout status become confirmed product settings, move those values into the future Command Center-managed content model rather than scattering them across page components.

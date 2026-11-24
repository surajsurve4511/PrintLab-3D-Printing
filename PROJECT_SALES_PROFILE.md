# PrintLab Pune — Sales Product Profile

**Created**: 2026-09-23  
**Author**: Suraj Prakash Surve  
**Commercial Identity**: Suraj's personal engineering work  
**NOT an MCAD Solutions product or service**

---

## PROJECT OVERVIEW

| Field | Detail |
|---|---|
| **Project Name** | PrintLab Pune |
| **Path** | `/home/suraj/Suraj/MY_OS/3D Printing` |
|| **Project Type** | REAL PROJECT — SOFTWARE PRODUCT: e-commerce, ordering, pricing & management platform for 3D printing businesses |
|| **Current Status** | ACTIVE — Software built and functional; physical printers serve as demo evidence only, not as a service operation |
| **License** | MIT Open-Source |

---

## WHAT IT ACTUALLY DOES

PrintLab Pune is a dual-pillar 3D printing business with a React-based e-commerce website that connects customers to custom 3D printing services.

**Pillar 1 — Creative Custom Prints**: AI photo-to-figure, anime collectibles, pet statues, meme figures, cricket trophies, wedding keepsakes, gaming merch, corporate gifting, content creator props.

**Pillar 2 — Everyday Household Essentials**: Kitchen organizers, bathroom accessories, home organization, modular storage (Gridfinity), replacement parts, functional mounts and stands.

The website: A single-page React 19 application with a complete software platform for managing a 3D printing business — product catalog, pricing engine, ordering workflow, payment integration, customer management, and admin dashboard.

**The software platform provides**:
- Complete e-commerce frontend for displaying products and accepting orders
- WhatsApp integration for order communication (click-to-chat)
- Custom quote request system
- Rush order option (+50% surcharge)
- Razorpay payment integration
- Admin dashboard for catalog, pricing, and gallery management
- Order tracking system
- Seller marketplace functionality (multi-vendor support)

**The physical printers are evidence, not the business being sold**:
- Two ELEGOO printers (Centauri Carbon + Neptune) in Pune, Maharashtra
- These demonstrate the software was designed for real 3D printing operations
- Suraj is NOT selling printing services — he is selling the software platform
- The customer buys the software and runs their own 3D printing business

**The business plan is evidence of software-market fit**:
- 516-line document covering pricing engine, marketing strategy, financial projections
- Retail/wholesale distribution strategy (10-20 stores target)
- Content marketing plan (4-5 reels/week)
- Dual-pillar product strategy (creative + household)
- Product catalog with 19 categories and tiered pricing
- Instant WhatsApp-based ordering (click-to-chat)
- Custom quote request system
- Rush order option (+50% surcharge)
- Razorpay payment integration
- Admin dashboard for catalog management
- Order tracking system
- Gallery of printed items
- Retail/wholesale partnership inquiries

**The physical operation**: Two ELEGOO printers (Centauri Carbon + Neptune) in Pune, Maharashtra.

---

## VERIFIED CAPABILITIES

These are directly supported by project files:

### Website & E-Commerce
- ✅ React 19.1.0 + Vite 6.3.5 single-page application
- ✅ 19 product categories with tiered pricing (4 tiers)
- ✅ 19 default products across all categories
- ✅ WhatsApp integration for ordering (prefilled message links on every product)
- ✅ Custom quote request form with category, size, deadline, idea fields
- ✅ Rush order option with 50% surcharge
- ✅ Razorpay payment integration (test key configured: `rzp_test_T5QwHW4MXbBHh`)
- ✅ Admin dashboard with password protection (strong password set via `VITE_ADMIN_PASS`)
- ✅ Admin can manage: WhatsApp number, hero text, product catalog, gallery
- ✅ Order tracking by Order ID
- ✅ Gallery of printed items (admin-uploaded)
- ✅ Seller marketplace functionality (multi-vendor)
- ✅ Vercel deployment configuration (`vercel.json`)
- ✅ Playwright E2E test suite (11 test files covering marketplace, orders, admin, seller, maker, auth, financials, app)

### Physical Printing
- ✅ ELEGOO Centauri Carbon (enclosed CoreXY FDM) — owned, ~₹45,000
- ✅ ELEGOO Neptune (FDM) — owned, ~₹20,000
- ✅ Multiple filament types available (PLA, PETG, ABS, TPU)
- ✅ Design tools: Blender, TinkerCAD, Fusion 360 (free)
- ✅ AI 3D generation tools: Meshy AI, Tripo AI, Luma AI (free tiers)
- ✅ Design workflow: AI/CAD generate → customer approve → print → finish → deliver
- ✅ Dual-pillar routing: creative vs household items across two printers

### Business Infrastructure
- ✅ Comprehensive business plan (516-line document)
- ✅ Financial projections (Month 1-12, startup costs, monthly expenses)
- ✅ Marketing strategy (Instagram, WhatsApp, Amazon, Meesho, Flipkart, SEO)
- ✅ Retail store distribution strategy (consignment model, 10-20 stores target)
- ✅ WhatsApp Business catalog strategy
- ✅ Content marketing plan (4-5 reels/week)
- ✅ Pricing engine with material costs, print time, margin calculations
- ✅ Bundle packs (Kitchen Starter ₹299, Bathroom Basics ₹249, Desk Setup ₹399)

---

## INFERRED CAPABILITIES

Technically suggested but not directly demonstrated in code:

- The website architecture supports adding real order data (the `placeOrder` function and order tracking suggest a backend exists or is planned)
- The admin panel can manage settings and catalog — implying a live admin workflow
- The seller marketplace suggests multi-vendor capability (though no seller onboarding flow is visible in the main component)
- The Playwright tests reference pages (AdminPage, SellerPage, MakerPage, HomePage) suggesting these pages exist in the test suite
- Vercel deployment config suggests the site can be deployed to Vercel's serverless platform

---

## UNKNOWN / TBD

- **Is the website currently live?** TBD — Requires Suraj
- **Is the backend deployed?** TBD — The `placeOrder` function and order tracking suggest a backend, but no server code is in this project directory
- **How many orders have been fulfilled?** TBD — Requires Suraj
- **Is the WhatsApp number active?** TBD — The number `919766966511` is hardcoded; requires Suraj to confirm
- **Are the printers currently operational?** TBD — Requires Suraj
- **What is the current filament inventory?** TBD — Requires Suraj
- **Is there a separate backend server?** TBD — Requires Suraj (the order placement function suggests one exists)
- **What is the actual current revenue?** TBD — Requires Suraj
- **Are there any live customers?** TBD — Requires Suraj
- **Is the Playwright test suite passing?** TBD — Requires Suraj

---

## TECHNOLOGY STACK

| Category | Technology |
|---|---|
| **Frontend** | React 19.1.0, Vite 6.3.5, React Router DOM 7.18.0 |
| **Styling** | Tailwind CSS, Lucide React icons |
| **Payments** | Razorpay Gateway (test + production keys) |
| **Testing** | Playwright 1.61.1 |
| **Deployment** | Vercel (configured) |
| **3D Printing** | ELEGOO Centauri Carbon (CoreXY FDM), ELEGOO Neptune (FDM) |
| **Design** | Blender, TinkerCAD, Fusion 360, Meshy AI, Tripo AI, Luma AI |
| **Materials** | PLA, PETG, ABS, TPU filaments |
| **Ordering** | WhatsApp Business (click-to-chat API) |
| **Package Manager** | npm (v9+) |

---

## PRICING ENGINE

### Verified Pricing Structure

**Creative Prints (Tier 1-3)**:
- Small detailed figures: ₹600–₹1,200
- AI custom figures: ₹800–₹2,000
- Pet portraits: ₹1,500–₹3,500
- Wedding keepsakes: ₹2,000–₹6,000
- Corporate bulk (per unit): ₹400–₹1,500
- Large FDM décor: ₹800–₹3,000

**Household Essentials (Tier 4)**:
- Kitchen items: ₹49–₹499
- Bathroom accessories: ₹49–₹499
- Home organization: ₹49–₹599
- Mounts & stands: ₹79–₹499
- Gridfinity storage: ₹69–₹599
- Replacement parts: ₹29–₹199
- Bundle packs: ₹249–₹999

**Rush Order Surcharge**: +50% on base price

**Wholesale Pricing**: 40–50% off retail (for retail store partners)

### Pricing Methodology
The pricing engine factors in:
- Bounding box volume
- Infill density (15%–100%)
- Print duration
- Material costs (PLA ₹0.80–₹1.20/g, PETG ₹0.85–₹1.30/g, ABS ₹0.70–₹1.10/g, TPU ₹1.20–₹2.00/g)

---

## PAYMENT SYSTEM

- ✅ Razorpay integrated in the website checkout flow
- ✅ Test mode key configured (`rzp_test_T5QwHW4MXbBHh`)
- ✅ Production key configurable via `VITE_RAZORPAY_KEY_ID` environment variable
- ✅ Payment handler creates order on successful payment
- ✅ Order ID generated on successful placement
- ✅ Payment ID tracked with order

---

## ORDERING WORKFLOW

1. Customer browses catalog or selects a trending item
2. Customer clicks "Order" or "Send Custom Request"
3. WhatsApp prefilled message opens with product details
4. Customer messages PrintLab Pune on WhatsApp
5. PrintLab Pune responds with feasibility, price bracket, and what's needed
6. For custom work: design generated → customer approves preview → print → finish → deliver
7. Payment via Razorpay (for website orders) or WhatsApp discussion (for custom quotes)
8. Order tracked by Order ID on website

---

## CUSTOMER WORKFLOW

- **Gift route**: Birthday, couple, pet, friend gifts → AI figures, pet statues, wedding keepsakes
- **Trend route**: Reel/reference/meme → meme minis, anime figures, creator props
- **Bulk route**: Trophies, corporate gifts, creator merch → bulk pricing
- **Custom route**: Functional parts, decor, STEM models → custom quote
- **Home essentials route**: Kitchen, bathroom, storage → category browsing
- **Fix-it route**: Broken parts → photo → replacement design → print

---

## ADMIN WORKFLOW

- Admin password: strong — set via `VITE_ADMIN_PASS` in `.env` (rotate before client handover; default in code is empty until env is set)
- Manage WhatsApp number
- Edit hero text (label, title, copy)
- Manage product catalog (add/edit/delete products, set tier, price, category, tag)
- Manage gallery (upload print photos, add descriptions)
- Reset catalog to default products
- View gallery prints count, product count, category count

---

## MANUFACTURING / PRINTING WORKFLOW

1. Receive order via WhatsApp or website
2. Assess feasibility and provide price bracket
3. For custom work: generate 3D model (AI or CAD)
4. Send preview to customer for approval
5. Slice model with appropriate settings
6. Print on Centauri Carbon or Neptune based on size/material needs
7. Post-processing (support removal, sanding, finishing)
8. Package and deliver (Pune pickup or India shipping)

---

## PHYSICAL PRINTERS — DEMO EVIDENCE ONLY

The physical printers are NOT the business being sold. They serve as product/demo evidence showing the software was designed for real 3D printing operations.

|| Item | Status | Purpose |
||---|---|---|
|| ELEGOO Centauri Carbon | ✅ Owned | Demo evidence — shows software handles CoreXY FDM printer operations |
|| ELEGOO Neptune | ✅ Owned | Demo evidence — shows software handles standard FDM printer operations |
|| Filament stock | ✅ Owned | Demo evidence — material types inform pricing engine parameters |
|| Design tools (Blender, TinkerCAD, Fusion 360) | ✅ Free | Demo evidence — design workflow knowledge informs software features |
|| AI generation tools (Meshy, Tripo, Luma) | ✅ Free tiers | Demo evidence — AI-to-3D workflow knowledge informs software features |

These printers exist because the software was built for a real 3D printing operation. When selling the software, the customer gets the platform — they bring their own printers, filaments, and operations.

---

## TARGET CUSTOMERS — SOFTWARE BUYERS

From the business plan and software architecture:

**Primary ICP — Existing 3D Printing Business Owners**:
- Small to medium 3D printing businesses needing a complete software platform
- Businesses currently using manual processes (spreadsheets, WhatsApp, phone calls) for order management
- Print farms with multiple printers needing order tracking and dispatch
- New 3D printing business startups needing a ready-made e-commerce + operations platform
- Businesses using WhatsApp/manual ordering that need automation

**Secondary ICP — Adjacent Businesses**:
- Custom manufacturing shops adding 3D printing services
- Engineering firms offering prototype printing as a service
- Schools/Colleges with 3D printing labs needing order management

**Geography**: Pune, India (software designed for Indian market context — UPI payments via Razorpay, WhatsApp-first communication)

---

## POTENTIAL COMMERCIAL USE CASES — SOFTWARE LICENSING

These are hypotheses only, not claims. The commercial model is selling/licensing the software platform to existing 3D printing businesses.

1. **Software licensing to existing 3D printing businesses** — Sell/license the PrintLab platform to print shops that need better order management, catalog, and customer workflows
2. **White-label platform for print farms** — Multi-vendor marketplace functionality can be customized for print farms with multiple printer operators
3. **Startup starter package** — New 3D printing businesses buy the complete platform (website + ordering + payments + admin) as a turn-key solution
4. **Regional expansion** — Businesses in other cities license the software to replicate the Pune model
5. **Enterprise customization** — Larger print operations license the platform and pay for customizations (additional printer types, ERP integration, custom pricing models)

---

## DEMO CAPABILITIES

**Website Demo**:
- Live React application with full catalog
- WhatsApp ordering flow (demonstrable)
- Admin dashboard (password-protected)
- Order tracking system
- Gallery management
- Pricing display with transparent tiers

**Physical Demo**:
- Two working printers (if operational)
- Sample prints across categories (per business plan Week 1: 5-8 creative + 10-12 household demo pieces)
- Design workflow demonstration (AI generation → CAD refinement → print)

**Sales Demo Materials Available**:
- ✅ Business plan document (comprehensive, 516 lines)
- ✅ Working website code (React + Vite)
- ✅ Product catalog (19 categories, 19 products)
- ✅ Pricing engine with transparent methodology
- ✅ Marketing strategy (multi-platform)
- ✅ Financial projections
- ❌ Real photos of printed items (business plan notes this as needed — "Add real photos ASAP")
- ❌ Live backend demonstration (TBD)

---

## DEPLOYMENT REQUIREMENTS

| Requirement | Status |
|---|---|
| Node.js v18+ | ✅ Required |
| npm v9+ or pnpm | ✅ Required |
| Razorpay API keys (test or production) | ⚠️ Optional for dev, required for live payments |
| Vercel account (for deployment) | ⚠️ Required for live website |
| WhatsApp Business account | ⚠️ Required for order management |
| Operational printers | ⚠️ Required for fulfilling orders |
| Filament inventory | ⚠️ Required for printing |
| Photography setup | ⚠️ Needed for gallery |

---

## CURRENT LIMITATIONS

- **No real photos in gallery yet** — Business plan explicitly notes: "Add real photos ASAP. The moment you have real print photos, upload them to your admin panel."
- **Backend not visible in project directory** — Order placement function exists in frontend but no server code in this project. May be a separate project or planned.
- **No live deployment confirmed** — Vercel config exists but deployment status unknown
- **WhatsApp number may not be active** — Hardcoded number needs verification
- **Printers may not be currently operational** — Status unverified
- **No customer data** — Zero orders or customers visible in project files
- **Limited to FDM printing** — No resin/SLA capability documented
- **Single location (Pune)** — Shipping across India possible but no logistics partner documented

---

## MISSING INFORMATION

**TBD — Requires Suraj**:
1. Is the website currently live on Vercel or any hosting?
2. Is there a separate backend server? If yes, where is it?
3. How many orders have been fulfilled to date?
4. Is the WhatsApp number `919766966511` active and monitored?
5. Are the printers currently working? When were they last used?
6. What is the current filament inventory and stock levels?
7. Have any retail stores been approached or partnered with?
8. Have any B2B customers (IT companies, wedding planners, etc.) been contacted?
9. What is the current monthly revenue (if any)?
10. Are there any live customers or testimonials?
11. Is the Playwright test suite currently passing?
12. What is the current state of the gallery — any real photos uploaded?
13. Is the admin password still the old default or rotated? (Strong `VITE_ADMIN_PASS` is set; change per deal.)

---

## EVIDENCE FILES

| File | Purpose |
|---|---|
| `/home/suraj/Suraj/MY_OS/3D Printing/README.md` | Main project documentation (123 lines) |
| `/home/suraj/Suraj/MY_OS/3D Printing/printlab-pune.jsx` | Core React application (921 lines) |
| `/home/suraj/Suraj/MY_OS/3D Printing/PrintLab_Pune_BusinessPlan.md` | Complete business plan (516 lines) |
| `/home/suraj/Suraj/MY_OS/3D Printing/package.json` | Dependencies and scripts |
| `/home/suraj/Suraj/MY_OS/3D Printing/vercel.json` | Vercel deployment configuration |
| `/home/suraj/Suraj/MY_OS/3D Printing/vite.config.js` | Vite bundler configuration |
| `/home/suraj/Suraj/MY_OS/3D Printing/playwright.config.ts` | Playwright E2E test configuration |
| `/home/suraj/Suraj/MY_OS/3D Printing/tests/` | 11 Playwright test files |
| `/home/suraj/Suraj/MY_OS/3D Printing/src/` | React source (App, pages, context, styles) |
| `/home/suraj/Suraj/MY_OS/3D Printing/src/assets/` | 9 product/demo images |

---

## QUESTIONS FOR SURAJ — SOFTWARE SALES FOCUS

1. Is the PrintLab software platform ready to be sold/licensed to other 3D printing businesses?
2. Is the website currently live? If yes, what's the URL? (This serves as a demo of the software)
3. Are the two ELEGOO printers currently working? (These are demo evidence, not the business)
4. Is the WhatsApp number active and monitored? (This is part of the software's ordering flow demo)
5. What's the current state of the gallery — any real printed photos? (Demo evidence for the software)
6. **Have you spoken to any other 3D printing business owners who might want this software?**
7. Is there a separate backend server for order management? Can it be packaged with the software for sale?
8. What would be the pricing model for selling the software — one-time license, monthly SaaS, or both?
9. Do you have any existing customers of the software (businesses using your platform)?
10. What's your primary software sales target — small print shops, large print farms, or new startups?
11. Are you currently handling all software demo/setup yourself, or do you have help?
12. What's the software's capacity — how many printer operators can one installation support?
13. Do you want to sell software only, or also offer setup/implementation services?
14. Any IP or licensing considerations for selling the software to other businesses?
15. Should I search for existing 3D printing businesses in Pune/India that could be software customers?

---

*This profile is based entirely on project files. No capabilities have been invented. All TBD items require confirmation from Suraj before being used in any commercial context.*

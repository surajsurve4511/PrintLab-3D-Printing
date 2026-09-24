# PrintLab — Commercial Product Dossier

## 1. Product Identity
*   **Final Product Name**: PrintLab OS
*   **Short Name**: PrintLab
*   **One-line Description**: A complete e-commerce, instant quoting, and order-management platform designed specifically for independent 3D printing businesses.
*   **Commercial Identity**: Suraj's personal software project (100% owned by Suraj, NOT associated with MCAD Solutions).
*   **Brand/Logo**: Currently unbranded.
*   **Website/Domain**: TBD (Acquired upon client demand).

## 2. Executive Summary
PrintLab OS is a ready-to-deploy software platform that transforms independent 3D printing operations into professional e-commerce businesses. It replaces scattered Instagram DMs and manual quoting with an integrated catalog, dynamic volumetric pricing engine, WhatsApp-first ordering workflow, and Razorpay checkout, all managed from a centralized admin dashboard.

## 3. What PrintLab Does
The software provides a dedicated digital storefront for 3D printed goods. It allows customers to browse pre-priced items (Creative and Household pillars) or submit custom 3D printing requests. It calculates pricing dynamically based on material and infill, processes payments via Razorpay, and routes the final structured order details directly to the business owner's WhatsApp.

## 4. Verified Capabilities
*   ✅ **Modern SPA Frontend**: Built on React 19 and Vite.
*   ✅ **E-Commerce Catalog**: 19 categories with 4-tier pricing structure.
*   ✅ **Dynamic Quoting**: Volumetric pricing estimating cost based on material, infill, and print duration.
*   ✅ **WhatsApp Integration**: Click-to-chat ordering that pre-fills structured product details.
*   ✅ **Payment Gateway**: Razorpay integration configured for checkout.
*   ✅ **Admin Dashboard**: Secure portal for managing catalog, pricing, and gallery.
*   ✅ **Testing**: Playwright End-to-End test suite coverage.

## 5. Planned Capabilities
*   **Backend Database Integration**: Connecting the application to Supabase for persistent order, user, and catalog storage (currently requires development before first client handover).
*   **Multi-Channel Syndication**: A feature to automatically post and manage product listings across multiple external shopping platforms directly from the PrintLab OS dashboard.
*   **In-Browser STL Viewer**: Future capability for customers to upload and preview 3D files.

## 6. Known Limitations
*   Currently a pure frontend implementation (relies on local state/WhatsApp routing until Supabase is integrated).
*   No built-in STL viewer or auto-slicing (customers cannot see G-code/print times automatically from their own files).
*   Relies heavily on WhatsApp as the primary CRM.

## 7. Ideal Customer Profile
*   **Primary**: Solo maker-entrepreneurs, small-to-medium independent print shops, and local print farms.
*   **Size**: 1 to 10 employees.
*   **Geography**: Global, with immediate high fit for the Indian market (UPI/Razorpay + WhatsApp ecosystem).

## 8. Buyer Personas
*   **3D Printing Business Owner**: The sole decision maker, technical buyer, and economic buyer. They understand 3D printing but lack web development expertise.

## 9. Customer Problems
*   **Slow Quoting**: Wasting hours manually calculating quotes for custom prints.
*   **Scattered Communication**: Losing track of orders across Instagram DMs and informal chats.
*   **Generic Platforms**: Tools like Shopify do not natively understand 3D printing variables (infill, material, bounding box).
*   **Unprofessional Appearance**: Looking like a hobbyist rather than a trusted manufacturing partner.

## 10. Use Cases
*   Providing a professional storefront for pre-designed trending items (anime figures, desk toys).
*   Offering a streamlined "Custom Quote" intake form for engineering/prototype requests.
*   Centralizing payments and order tracking for an established print farm.

## 11. Features
*   **Dynamic Quoting Engine**: 
    *   *Status*: VERIFIED (Frontend)
    *   *Value*: Saves hours of manual calculation; provides instant gratification for buyers.
*   **WhatsApp Ordering Flow**: 
    *   *Status*: VERIFIED
    *   *Value*: High conversion rate; directly connects buyers to the shop owner.
*   **Admin Dashboard**: 
    *   *Status*: VERIFIED
    *   *Value*: Total control over catalog and pricing without touching code.
*   **Razorpay Integration**: 
    *   *Status*: VERIFIED
    *   *Value*: Secure, automated payment collection.
*   **Supabase Backend**: 
    *   *Status*: PLANNED
    *   *Value*: Persistent data and scalable architecture.
*   **Multi-Channel Syndication**: 
    *   *Status*: PLANNED
    *   *Value*: Manage inventory once, sell everywhere.

## 12. Technical Architecture
*   **Frontend**: React 19.1.0, Vite 6.3.5, React Router DOM 7.18.0
*   **Styling**: Tailwind CSS, Lucide React
*   **Testing**: Playwright 1.61.1
*   **Package Manager**: npm

## 13. Deployment
*   **Current/Supported**: Vercel (Frontend).
*   **Standard Target Stack**: Vercel (Frontend) + Supabase (Backend).
*   We handle deployment for the client.

## 14. Integrations
*   **Razorpay**: For payment processing (client brings their own keys).
*   **WhatsApp Business API/Click-to-chat**: For CRM and order intake (client brings their own number).

## 15. Demo
*   **Live Demo URL**: https://3d-printing-sable.vercel.app/
*   **Ideal Workflow**: Allow prospect to explore the storefront demo link first, then show the Admin Dashboard live during a follow-up conversation. Max 10 minutes.
*   **Visual Assets**: Screenshots located at `/home/suraj/Suraj/MY_OS/3D Printing/docs/images`.

## 16. Commercial Model
*   **Managed/Hosted**: We deploy Vercel + Supabase for the client (nominal setup fee + hosting costs).
*   **Source-Code License**: Premium pricing for raw source code access.
*   **White-Label**: Premium fee to remove PrintLab branding.
*   **Custom Deployment**: Bespoke engineering changes (billed separately).

## 17. Pricing
*   **Setup Fee**: Nominal (TBD exact figure).
*   **Hosting/Domain**: Initial package includes 1 year domain price and Supabase premium costs.
*   **Engineering Buffer**: Additional budget reserved for custom modifications.
*   *Exact pricing figures remain TBD and require Suraj's final approval.*

## 18. Licensing
*   **Usage**: Single-business license.
*   **Modification**: Customers MAY modify the code for their own operations.
*   **Resale**: Customers MAY NOT resell the software.
*   **White-label**: Permitted only with the premium fee.

## 19. IP / Ownership
*   100% owned by Suraj.
*   Built using standard open-source technologies (React, Node, Tailwind).
*   No restricted commercial templates or assets used.

## 20. Third-Party Dependencies
*   React, Vite, TailwindCSS, Lucide-React, Playwright.

## 21. Competitive Landscape
*   **Competitors**: Shopify, WooCommerce, Etsy, generic website builders.

## 22. Differentiation
*   Unlike Shopify, PrintLab OS is exclusively built for the 3D printing industry.
*   Built-in logic for material costs, infill percentages, and dual-pillar catalog structures.
*   WhatsApp-first architecture optimized for high-touch custom manufacturing sales.

## 23. Sales Messaging
*   "Turn your 3D printers into a professional e-commerce business instantly."
*   "Stop losing hours to manual quoting and scattered Instagram DMs."
*   "Get a dedicated platform that actually understands infill, material, and print time."

## 24. Common Objections
*   *Objection*: "I already have a Shopify store."
*   *Objection*: "I prefer to quote everything manually to ensure accuracy."

## 25. Objection Responses
*   *Response to Shopify*: "Shopify is built for t-shirts and mugs. PrintLab is built for 3D printing, with native volumetric pricing and WhatsApp integrations that Shopify charges hundreds of dollars a month in plugins for."
*   *Response to Manual Quoting*: "PrintLab filters out the tire-kickers by providing instant estimates, bringing you highly qualified leads ready to buy."

## 26. Implementation
*   Our team (Suraj) handles the standard Vercel + Supabase deployment.

## 27. Support & Maintenance
*   Handled via the engineering buffer included in the commercial package.

## 28. Customer Responsibilities
*   Client MUST provide their own Razorpay API keys.
*   Client MUST provide their own WhatsApp Business phone number.

## 29. Hermes Sales Rules

### MAY CLAIM
*   Hermes may claim the software automates quoting, improves professional appearance, and centralizes orders.

### MUST VERIFY
*   Pricing details and custom engineering estimates must be verified with Suraj.

### MUST ASK SURAJ
*   Any custom development promises, specific delivery deadlines, or enterprise discounts.

### MUST NEVER CLAIM
*   Never claim the software performs automatic STL slicing, G-code generation, or physical 3D print fulfillment.

## 30. Sales Approval Rules
*   **Outreach & Proposals**: Hermes IS AUTHORIZED to send proposals, emails, and LinkedIn messages WITHOUT Suraj's explicit permission.
*   **AI FINGERPRINT MANDATE**: **CRITICAL:** Whenever Hermes writes or performs any action on its own, it MUST explicitly state that it is an AI action. It must carry an AI fingerprint and transparently let the user know they are interacting with an AI agent.
*   **Meetings**: Hermes may automatically book meetings on Suraj's calendar.

## 31. Evidence Files
*   **Core App**: `/home/suraj/Suraj/MY_OS/3D Printing/printlab-pune.jsx`
*   **Demo Screenshots**: `/home/suraj/Suraj/MY_OS/3D Printing/docs/images`
*   **Business Plan**: `/home/suraj/Suraj/MY_OS/3D Printing/PrintLab_Pune_BusinessPlan.md`

## 32. Unknown / TBD
*   Exact numeric pricing for the Setup Fee, Source-Code License, and White-Label Premium.
*   Exact timeline for Supabase integration completion.

## 33. Legal/IP Review Items
*   Drafting the standard single-business software license agreement preventing resale.

## 34. Change History
*   **2026-09-24**: Initial Commercial Dossier generated by Antigravity AI.

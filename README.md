# 🖨️ PrintLab Pune — On-Demand 3D Printing E-Commerce & Fabrication Platform

> Modern web platform and instant manufacturing pipeline connecting creators and consumers with custom 3D printing fabrication, real-time pricing calculation, and automated payment gateways.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Client Layer (Vite + React 19)              │
│  ┌──────────────────┐  ┌────────────────┐  ┌──────────────┐ │
│  │ Product Catalog  │  │ Instant Quote  │  │ Admin ERP &  │ │
│  │ & 3D Configurator│  │ Volume Engine  │  │ Maker Portal │ │
│  └─────────┬────────┘  └───────┬────────┘  └──────┬───────┘ │
└────────────┼───────────────────┼──────────────────┼─────────┘
             │                   │                  │
             ▼                   ▼                  ▼
┌─────────────────────────────────────────────────────────────┐
│                     Business & Pricing Engine               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Material Density & Infill Estimator (PLA, PETG, ABS)  │  │
│  │ Layer Height & Machine Time Calculations              │  │
│  │ Dual-Pillar Routing: Custom Collectibles vs Household │  │
│  └─────────────────────────────┬─────────────────────────┘  │
└────────────────────────────────┼────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                Fulfillment & Payment Integration            │
│  ┌───────────────────────┐     ┌─────────────────────────┐  │
│  │ Razorpay Webhooks     │     │ Physical Printer Array  │  │
│  │ & Payment Checkout    │     │ (ELEGOO Centauri/Neptune)│ │
│  └───────────────────────┘     └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

- **Dual-Pillar E-Commerce Catalog**:
  - *Creative Custom Prints*: AI photo-to-figure models, anime collectibles, gaming desk accessories, lithophanes, and corporate trophies.
  - *Everyday Household Essentials*: Modular kitchen organization, cable organizers, replacement parts, and bathroom fixtures.
- **Instant Volumetric Pricing Estimator**: Dynamic quoting algorithm factoring in bounding box volume, infill density (15%–100%), print duration, and material costs (PLA, PETG, ABS, TPU, Resin).
- **Interactive Maker & Admin Dashboard**: Real-time order tracking, production queue scheduling, material inventory alerts, and revenue metrics.
- **Payment & Order Automation**: Full Razorpay checkout integration with automated invoice generation and customer status updates.
- **End-to-End Automated Testing**: Comprehensive Playwright test suite validating checkout flows, UI responsiveness, and quote calculation accuracy.

---

## 💻 Tech Stack

| Category | Technology | Description |
|---|---|---|
| **Frontend Framework** | React 19.1.0 | Component-based modern UI architecture |
| **Bundler / Tooling** | Vite 6.3.5 | High-speed ESM development and production build system |
| **Styling & Icons** | Tailwind CSS & Lucide React | Modern utility-first responsive styling and SVG iconography |
| **Routing** | React Router DOM 7.18.0 | Client-side dynamic routing |
| **Payments** | Razorpay Gateway | Automated payments, webhooks, and subscription handling |
| **E2E Testing** | Playwright 1.61.1 | Automated browser-based test suite |
| **Deployment** | Vercel | Serverless web hosting and edge routing configuration |

---

## 📋 Prerequisites & System Requirements

- **Node.js**: v18.0.0 or higher
- **Package Manager**: `npm` (v9+) or `pnpm`
- **Modern Browser**: Chrome, Firefox, Safari, or Edge supporting modern JavaScript (ES2022+)
- **Optional**: Razorpay Test/Live API keys for payment processing

---

## 🚀 Installation & Quickstart

```bash
# 1. Navigate to the project directory
cd "/home/suraj/Suraj/MY_OS/3D Printing"

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional for Razorpay)
# Set your VITE_RAZORPAY_KEY_ID in .env if testing live checkout
cp .env.example .env 2>/dev/null || echo "VITE_RAZORPAY_KEY_ID=rzp_test_sample" > .env

# 4. Launch development server
npm run dev

# 5. Build for production
npm run build

# 6. Run end-to-end Playwright tests
npx playwright test
```

The application will be accessible at `http://localhost:5173`.

---

## 📂 Directory Structure

```
3D Printing/
├── PrintLab_Pune_BusinessPlan.md   # Comprehensive business strategy & product roadmap
├── index.html                      # Single-page application root entry
├── package.json                    # Project dependencies and npm scripts
├── playwright.config.ts            # Playwright E2E testing configuration
├── printlab-pune.jsx               # Core marketplace UI and interactive configurator
├── src/                            # Modular React components and state management
├── tests/                          # Automated Playwright test specifications
├── vercel.json                     # Vercel deployment routing rules
└── vite.config.js                  # Vite bundler configuration
```

---

## 👤 Author & Attribution

- **Author**: Suraj Prakash Surve
- **Project**: PrintLab Pune
- **License**: Open-Source under the [MIT License](LICENSE)

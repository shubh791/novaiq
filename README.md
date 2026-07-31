# NOVAIQ — Enterprise Software & AI Engineering Platform

> **Azilen-Inspired Modern Web Application**  
> NOVAIQ is a high-performance, enterprise-grade multi-page marketing and technical showcase web application featuring **32 fully built, responsive pages**, custom interactive SVG architecture pipelines, unified mega-menu navigation systems, curated OKLCH color palettes, and glassmorphism UI components.

---

## 🌟 Key Highlights & Design Achievements

- **32 Enterprise Pages Fully Built & Connected**:
  - **Core Pages**: Homepage (`index.html`), About (`about.html`), Contact (`contact.html`).
  - **6 Product Engineering Subpages**: Cloud Engineering (`cloud-engineering.html`), SaaS Engineering (`saas-engineering.html`), DevOps & Platform (`devops-platform.html`), Legacy Modernization (`legacy-modernization.html`), QA Automation (`qa-automation.html`), Mobile Engineering (`mobile-engineering.html`).
  - **6 Data & AI Practice Subpages**: Generative AI (`generative-ai.html`), Machine Learning (`machine-learning.html`), Data Engineering (`data-engineering.html`), Computer Vision (`computer-vision.html`), Predictive Analytics (`predictive-analytics.html`), AI Governance (`ai-governance.html`).
  - **6 Enterprise Practice Subpages**: Custom Software Engineering (`custom-software-engineering.html`), Enterprise Architecture (`enterprise-architecture-consulting.html`), Cloud-Native Transformation (`cloud-native-transformation.html`), Cybersecurity & Resilience (`cybersecurity-resilience.html`), Agile & DevOps Advisory (`agile-devops-advisory.html`), Managed Services SLA (`managed-services-sla.html`).
  - **6 Industry Subpages**: CleanTech (`cleantech.html`), FinTech (`fintech.html`), HRTech (`hr-tech.html`), InsurTech (`insurtech.html`), Manufacturing Industry 4.0 (`manufacturing.html`), RetailTech (`retail-tech.html`).
  - **3 Resource Hub Subpages**: Insights & Whitepapers (`insights.html`), Documentation & API Specs (`documentation.html`), Case Studies & Enterprise ROI (`case-studies.html`).

- **Azilen-Style Sunflower & Mound Mega Menu Rail System**:
  - Shared dynamic mounting system (`js/components.js`) rendering unified headers, mega menus, announcement bars, mobile drawers, and footers across all 32 pages.
  - Interactive SVG visual cards embedded inside Product Engineering (Sunflower ring) and Enterprise Practices (Mound hierarchy) mega menus.

- **Custom Animated SVG Reference Architecture Pipelines (PART 03)**:
  - Every industry practice page features a bespoke, responsive animated SVG illustration (`viewBox="0 0 800 340"`) with real-time CSS keyframe signal flow lines (`stroke-dasharray`, `@keyframes flowDash*`) and glowing core nodes:
    - **CleanTech**: Smart Grid Ingestion -> AI Load Balancing -> BESS Storage & ESG Logging.
    - **FinTech**: Transaction Telemetry -> GPU Fraud Engine -> Real-Time AML & Ledger.
    - **HRTech**: Multi-ATS Feeds -> AI Matching & Bias Engine -> ERP/HRIS & Candidate Sync.
    - **InsurTech**: FNOL Multi-Modal Claims -> Vision & Policy Core -> Fraud Detection & Payout.
    - **RetailTech**: POS & WMS Feeds -> AI Demand Core -> Dynamic Pricing & Auto-PO Sync.
    - **Manufacturing**: 1000 FPS Vision & SCADA -> Edge AI Rejection Core -> Pneumatic Arm Divert & SAP Log.

- **Single Sleek Visual Container Standard**:
  - All visual containers (`.industry-hero-visual`, `.industry-picture-frame`, `.practice-visual`) use single sleek glassmorphism frames with `padding: 0; overflow: hidden;` and zero double outer padded rings.
  - Text placeholder badges (`.picture-placeholder-tag`) are hidden globally (`display: none !important;`).

- **Clipped & Bounded Interaction System**:
  - Button click ripples (`.btn__ripple`) strictly clipped inside button boundaries (`position: relative !important; overflow: hidden !important;`) to prevent layout breaking or unwanted background circles.
  - Smooth anchor scrolling with active sub-navigation rail highlighting.

---

## 🛠️ Technology Stack & Architecture

- **Core Structure**: Semantic HTML5 & ES6+ Vanilla JavaScript.
- **Styling Layer**: Vanilla CSS3 using OKLCH color spaces, CSS custom properties (design tokens), fluid typography (`clamp()`), and CSS Grid/Flexbox layouts.
- **Component Injection Engine**: `js/components.js` provides centralized, zero-dependency DOM injection for site headers, mega menus, mobile drawers, announcement bars, and footers.
- **Theme Persistence**: Dark & Light mode toggle with local storage persistence (`novaiq-theme`) and prefers-color-scheme detection.

---

## 📁 Repository Directory Structure

```
ai web-task/
├── index.html                           # Main Enterprise AI Landing Page
├── about.html                           # Company Overview & Vision
├── contact.html                         # Interactive Contact & Briefing Booking
│
├── product-engineering/                 # Product Engineering Practice Subpages
│   ├── cloud-engineering.html
│   ├── saas-engineering.html
│   ├── devops-platform.html
│   ├── legacy-modernization.html
│   ├── qa-automation.html
│   └── mobile-engineering.html
│
├── data-ai/                             # Data & AI Practice Subpages
│   ├── generative-ai.html
│   ├── machine-learning.html
│   ├── data-engineering.html
│   ├── computer-vision.html
│   ├── predictive-analytics.html
│   └── ai-governance.html
│
├── enterprise-practices/               # Enterprise Practices Subpages
│   ├── custom-software-engineering.html
│   ├── enterprise-architecture-consulting.html
│   ├── cloud-native-transformation.html
│   ├── cybersecurity-resilience.html
│   ├── agile-devops-advisory.html
│   └── managed-services-sla.html
│
├── industries/                          # Industry Practice Subpages
│   ├── cleantech.html
│   ├── fintech.html
│   ├── hr-tech.html
│   ├── insurtech.html
│   ├── manufacturing.html
│   └── retail-tech.html
│
├── resources/                          # Resource Hub Subpages
│   ├── insights.html
│   ├── documentation.html
│   └── case-studies.html
│
├── css/                                # Modular CSS Architecture
│   ├── base/                           # Tokens, reset, typography, motion, interactions
│   │   ├── tokens.css
│   │   ├── reset.css
│   │   ├── typography.css
│   │   ├── premium.css
│   │   └── interactions.css
│   ├── components/                     # Reusable UI components (buttons, cards, badges)
│   │   └── button.css
│   ├── layout/                         # Shell layouts (header, footer, nav, announcement)
│   ├── sections/                       # Section-specific styles
│   └── custom/                         # Premium overrides & mobile responsiveness
│       ├── industry-pages-premium.css
│       ├── enterprise-practices-pages.css
│       └── mobile-premium.css
│
├── js/                                 # Modular JavaScript Engine
│   ├── components.js                   # Header/Footer/MegaMenu DOM Injection Engine
│   ├── main.js                         # Smooth scroll, active state, theme toggle, ripple
│   └── effects.js                      # Custom fine-pointer 3D tilt & cursor effects
│
└── assets/                             # Static Media & Visual Assets
    └── images/                         # Organized subfolders for capabilities & industries
```

---

## 🎨 Design System & UI Architecture

### 1. Color Palette & OKLCH Color Tokens
The site uses curated OKLCH color tokens for maximum vibrancy and accessibility:
- **Surface**: `oklch(14% 0.02 278)` (Dark Surface) / `oklch(99% 0 0)` (Light Surface)
- **Primary Accent**: `oklch(64% 0.22 278)` (Electric Indigo / Violet)
- **Glow Accent**: `oklch(75% 0.18 215)` (Cyan Glow)
- **Success Highlight**: `oklch(70% 0.2 150)` (Emerald Green)

### 2. Glassmorphism & Micro-Interactions
- Floating cards use `backdrop-filter: blur(12px) saturate(130%)` with subtle 1px OKLCH borders.
- Hover states feature `translateY(-4px)` lifts and smooth exponential easing (`var(--ease-out-expo)`).

### 3. Responsive Breakpoints
- **Desktop (Large)**: > 1280px (Full 12-column grid layout)
- **Laptop / Tablet**: 768px – 1024px (2-column bento grids & sticky sidebars)
- **Mobile**: < 768px (Single-column layout, touch-optimized mega menu drawer)

---

## 🚀 Running Locally

1. Clone or download the repository directory.
2. Serve using any static file server:
   - **VS Code Live Server**: Right-click `index.html` -> "Open with Live Server" (e.g., `http://127.0.0.1:5500/index.html`).
   - **Python**: Run `python -m http.server 8000` in the root folder and open `http://localhost:8000`.
   - **Node / npx**: Run `npx serve .` in the root folder.

---

## 📝 License & Attribution
Designed & Engineered for **NOVAIQ Enterprise Software Systems**. All rights reserved.

# Agenciex Studio — React + Vite Replication

An exact, high-fidelity replication of [Agenciex](https://agenciex.framer.website/) built with **React**, **Vite**, **Three.js**, and **Tailwind CSS**.

---

## ✨ Features & Visual Accuracy

### 1. Interactive 3D Twist Band Hero (`TwistBandHero.jsx`)
- **Exact Three.js Möbius Twist Band Geometry**: 10 project cards mapped parametrically along a 3D twisting curve with vertical wave motion and custom curvature math.
- **Intro Loading Sequence**:
  - `00%` → `100%` smooth cubic-bezier counter.
  - Linear accent progress bar (`#FF6036`).
  - Twist band zooms smoothly from `scale(0.3)` to full size `scale(1)` with `cubic-bezier(0.65, 0, 0.25, 1)`.
  - Cards begin with solid brand covers (`#FF6036`, `#151515`, `#F3EDE4`) and stagger-fade into full photographic covers.
  - Subtle dot grid background with elliptical radial mask.
- **Inertia Drag & Auto-Spin**:
  - Smooth continuous rotation with momentum and inertia.
  - Interactive pointer events (`grab` → `grabbing`), responsive tilt on vertical drag, and direction-aware flick inertia.
- **Raycasting & Hover Title Pill**:
  - Dynamically detects the 3 front-most cards under cursor.
  - Displays a floating glass pill tooltip with the active project title following the mouse.
  - Clicking any card opens the detailed Project Modal preview.
- **Responsive Dynamic Framing**:
  - Automatically calculates screen aspect ratio and projection bounds to adjust camera FOV on mobile, tablet, and desktop viewports.

### 2. Floating Glass Pill Navigation (`Navbar.jsx`)
- Centered floating glass pill bar with `backdrop-filter: blur(14px) saturate(160%)`.
- **Sliding Orange Indicator**: Smoothly follows cursor hover across links with spring physics.
- **Rolling Typography Effect**: Stacked text spans that roll up on hover.
- Brand logo: `Agencie` with distinct orange `x`.
- Mobile drawer menu with smooth open/close transitions.

### 3. Key Sections & Content
- **Stats Section**: High-impact metrics (`12+ Years active`, `350+ Brands built`, `98% Client retention`, `40+ Awards won`) with subtle borders and typography.
- **About the Studio**: Tagged intro, rating badge (`4.9` ★★★★★ from 200+ reviews), `12+ Years` experience badge, 2026 award badge, and photography showcase.
- **Big Impact Statement**: Editorial full-width banner ("Helping brands grow with clear, confident design.").
- **Agency Services & Industry Showcase**:
  - Strategy & development overview cards.
  - 4 interactive industry tabs (`Beauty & wellness`, `Food & hospitality`, `Sports & lifestyle`, `Tech & startups`) with metrics, custom copy, and imagery.
- **Brands Marquee**: Infinite smooth scrolling ticker of partner logos.
- **Stack Cards / Studio Philosophy**: 3 sequential cards (`01 Ideas with a plan`, `02 Senior specialists`, `03 Made to measure`) featuring rotating gradient glows and editorial photography.
- **Awards & Recognition Table**: Interactive hover rows detailing awards from Shelfwise, Mark & Form, Motion Brand Prize, and Webcraft Gallery.
- **Contrasting Dual Marquees**: Orange banner and Dark Gray banner moving in opposing directions.
- **Testimonials Deck**: Client quotes carousel with prev/next buttons, numeric counter (`01 / 05`), ratings, and social pills.
- **Wavy Ribbon Marquee (`RibbonMarquee.jsx`)**: Sinusoidal mathematical ribbon in the footer stage where cards travel along the wave, rotating with the curve slope and dynamically scaling with lighting simulation.
- **Site Footer**: Massive `Agenciex` wordmark, copyright, and direct inquiry link.
- **Interactive Project Modal**: Instant modal preview with metadata and deliverables.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build
```bash
# Build optimized assets
npm run build

# Preview production build locally
npm run preview
```

---

## 🎨 How to Customize Images & Content

All content, texts, images, and links are cleanly structured in:
`src/data/siteData.js`

- **To replace Twist Band cards**: Update `heroProjects` array with your own image URLs or local paths (e.g., `/images/my-project.jpg`).
- **To replace Ribbon Marquee cards**: Update `ribbonImages` array.
- **To update Services, Testimonials, or Awards**: Edit the respective objects in `siteData.js`.

---

## 📦 Project Structure

```
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── siteData.js
    └── components/
        ├── Navbar.jsx
        ├── TwistBandHero.jsx
        ├── StatsSection.jsx
        ├── AboutSection.jsx
        ├── BigTextSection.jsx
        ├── ServicesSection.jsx
        ├── BrandsMarquee.jsx
        ├── StackCardsSection.jsx
        ├── AwardsSection.jsx
        ├── MovingMarquees.jsx
        ├── TestimonialsSection.jsx
        ├── RibbonMarquee.jsx
        ├── Footer.jsx
        └── ProjectModal.jsx
```

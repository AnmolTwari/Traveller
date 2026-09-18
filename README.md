# 🏔️ WanderTribe — Curated Group Trips & Adventure Travel Platform

> **"Stop Scrolling. Start Tripping."**  
> A high-conversion, responsive Next.js 16 web application built for curated small-group travel departures, solo backpackers, and experiential expeditions across India.

[![Next.js](https://img.shields.io/badge/Next.js-16.3.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.8-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-Icons-F59E0B?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![Status](https://img.shields.io/badge/Production-Ready-10B981?style=for-the-badge)](https://wandertribe.co)

---

## 🌟 Executive Overview

**WanderTribe** is a modern, experiential travel booking and discovery platform tailored for Gen Z and millennial travelers seeking curated, safe, small-group adventures (12–16 trippers max). 

Traditional group tour websites are often cluttered, slow, and hide crucial details like batch availability, female safety measures, and day-by-day itineraries. WanderTribe solves this by combining a **dark-mode glassmorphic design system**, **zero-friction WhatsApp booking funnels**, **live batch date switchers**, and **transparent pricing/inclusions matrices** into an intuitive single-page web app.

---

## 🚀 Key Features & Capabilities

### 1. 🧭 Dynamic Group Trips Explorer
* **Filter by Region/Category**: One-click filtering across *All Expeditions*, *Himalayas (Spiti Valley 4x4)*, *Northeast (Meghalaya Living Roots)*, *Coastal (Goa Monsoon)*, and *Autumn Special (Kashmir)*.
* **In-Card Live Batch Switcher**: Trippers can preview and select upcoming departure dates directly on the trip card without reloading or navigating away.
* **Urgency & Inventory Signals**: Real-time batch status badges (*"⚡ Only 2 Seats Left"*, *"Filling Fast"*, *"Available"*).
* **Transparent Pricing**: Clear discount tags, starting prices, and ₹2,000 seat-locking token highlights.

### 2. 🗺️ Interactive Day-by-Day Itinerary Viewer
* **Flagship Expedition Breakdown**: Interactive day tabs with route details, key highlights, meal inclusions, accommodation types, altitude markers, and activity difficulty gauges (*Easy*, *Moderate*, *Challenging*, *Relaxed*).
* **Deep-Dive Itinerary Modal**: Full modal experience for any trip card with interactive accordion steps, photo gallery, inclusion badges, and direct Captain inquiry hooks.

### 3. 💬 1-Click Contextual WhatsApp Booking Funnel
* **Smart URL Generator**: Automatically constructs pre-formatted, contextual WhatsApp messages containing the exact trip title, selected batch dates, and tripper count.
* **High-Conversion Frictionless Flow**: Eliminates complex checkout forms by connecting prospective trippers directly with trip leaders via WhatsApp.

### 4. 📅 Interactive Annual Trip Calendar & Schedule Modal
* **Instant Text/Markdown Schedule Generator**: Allows users to preview and simulate download of the entire 2026–2027 annual departures calendar.
* **Confetti Celebration FX**: Leverages `canvas-confetti` for celebratory visual feedback upon calendar retrieval.
* **Direct Lead Capture**: Integrated button to request the official PDF calendar via WhatsApp.

### 5. ⚖️ Inclusions vs. Exclusions Matrix
* **Clear Side-by-Side Comparison**: Transparent breakdown of what’s covered (4x4 expedition vehicles, certified captains, homestays, daily meals, oxygen cylinders & medical kits) versus what’s not (personal expenses, flights).
* **Trust & Transparency Badges**: Boosts booking confidence with clear policies and zero hidden surcharges.

### 6. 🛡️ Certified Trip Captains & Solo Female Safety Showcase
* **Wilderness Leader Profiles**: Highlights certified first-responder captains, years of experience, trips led, certifications, and Instagram handles.
* **Solo-Friendly & Female Safety Standards**: Verified female-friendly homestays, zero-creep tolerance policy, gender-balanced batches, and dedicated emergency SOPs.

### 7. 💬 Tripper Review Wall with Persona Filters
* **Filtered Social Proof**: Filter reviews by traveler persona (*Solo Traveler*, *Solo Female Traveler*, *With Friends*, *Couple*).
* **Verified Tripper Badges**: Authentic community quotes, batch dates, and user handles.

### 8. 📱 Mobile-First Sticky Floating Action Bar
* **High-Converting Mobile Dock**: Persistent bottom navigation bar on mobile viewports for instant WhatsApp reservations and calendar downloads.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16.3.2](https://nextjs.org/) | App Router, Server/Client components, SSR & SEO optimization |
| **UI Library** | [React 19.2.8](https://react.dev/) | Component-driven architecture and state management |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict type safety across data schemas and component props |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern utility classes, CSS variables, and PostCSS integration |
| **Design System** | Custom Glassmorphism | Frosted backdrop filters, glowing gradients, dark canvas (`#090d16`) |
| **Typography** | Google Fonts (*Outfit* + *Plus Jakarta Sans*) | High-impact headings with ultra-readable body text |
| **Icons** | [Lucide React](https://lucide.dev/) | Clean, accessible, modern SVG icon set |
| **Micro-Interactions** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) | Dynamic celebration effects for modal actions |
| **Deployment** | [Vercel](https://vercel.com/) | Edge network hosting, continuous deployment, and performance monitoring |

---

## 📂 Project Architecture

```plaintext
Traveller/
├── public/                     # Static assets, hero banners, icons & favicon
│   ├── favicon.ico
│   ├── hero-banner.jpg
│   └── spiti-cover.jpg
├── src/
│   ├── app/                    # Next.js App Router root
│   │   ├── globals.css         # Tailwind CSS v4, custom glassmorphism & keyframes
│   │   ├── layout.tsx          # Root layout with OpenGraph, SEO meta & Google Fonts
│   │   └── page.tsx            # Main landing page orchestrating all sections
│   ├── components/             # Reusable UI component modules
│   │   ├── AdvanceBookingBanner.tsx   # ₹2,000 token advance & booking guarantee banner
│   │   ├── CalendarDownloadModal.tsx  # Interactive annual departure calendar & confetti
│   │   ├── CaptainsAndSafety.tsx      # Trip leader profiles & solo female safety standards
│   │   ├── FAQSection.tsx             # Categorized accordion FAQ system
│   │   ├── FeaturedItinerarySection.tsx # Flagship interactive day-by-day itinerary
│   │   ├── FloatingWhatsAppBar.tsx    # Mobile-first sticky bottom conversion bar
│   │   ├── Footer.tsx                 # Brand footer, links, contact & social info
│   │   ├── HeroSection.tsx            # High-impact hero with CTA & quick stats
│   │   ├── InclusionsExclusions.tsx   # Side-by-side transparent package comparison
│   │   ├── InstagramIcon.tsx          # Custom SVG Instagram branding icon
│   │   ├── ItineraryModal.tsx         # Detailed deep-dive trip itinerary modal
│   │   ├── Navbar.tsx                 # Sticky navigation with announcement ticker
│   │   ├── ReviewsWall.tsx            # Persona-filtered testimonial & review wall
│   │   └── TripsSection.tsx           # Category filterable trips grid with batch selector
│   └── data/
│       └── tripsData.ts        # Centralized Single-Source-of-Truth configuration
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
└── README.md                   # Project documentation
```

---

## ⚙️ Configuration & Customization

The platform is designed to be **100% white-label ready**. All brand details, contact numbers, trips, batches, captains, FAQs, and pricing are centralized in a single file:  
`src/data/tripsData.ts`

```typescript
// Example: Updating the brand configuration
export const BRAND_CONFIG = {
  name: "WanderTribe",
  tagline: "Curated Group Trips & Adventures",
  heroHeadline: "Stop Scrolling. Start Tripping.",
  phoneDisplay: "+91 98765 43210",
  whatsappNumber: "919876543210", // Used for automated wa.me deep links
  email: "hello@wandertribe.co",
  advanceAmount: "₹2,000",
  communityRating: 4.9,
  happyTrippersCount: "1,200+",
  tripsCompleted: "85+",
};
```

---

## 💻 Getting Started Locally

### Prerequisites
* **Node.js**: `v18.17.0` or higher
* **Package Manager**: `npm`, `pnpm`, `yarn`, or `bun`

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/wander-tribe.git
   cd wander-tribe
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Local Development Server**
   ```bash
   npm run dev
   ```

4. **View in Browser**  
   Navigate to [http://localhost:3000](http://localhost:3000) to explore the application.

5. **Build for Production**
   ```bash
   npm run build
   npm run start
   ```

---

## 🎨 UI/UX & Design Philosophy

* **Dark-Mode Aesthetic (`#090d16`)**: Reduces eye strain while allowing vibrant outdoor destination photography and neon amber/orange accents to stand out.
* **Frosted Glassmorphism**: Utilizes `backdrop-blur` with subtle 1px border highlights for depth and premium hierarchy.
* **Modern Typography**:
  * **Outfit**: Bold, character-rich headings for strong visual identity.
  * **Plus Jakarta Sans**: Crisp, modern sans-serif optimized for long-form reading on mobile screens.
* **Micro-Animations**: Smooth scale transforms, rotating accents, glowing ambient blurs, and confetti celebrations create an engaging, alive user experience.

---

## 📈 Performance & SEO Best Practices

* **Optimized Metadata**: Configured OpenGraph (`og:image`, `og:title`, `og:description`) and Twitter cards in `src/app/layout.tsx`.
* **Zero Layout Shift (CLS)**: Pre-allocated aspect ratios and optimized image containers.
* **Semantic HTML5**: Structured `<main>`, `<header>`, `<section>`, `<article>`, and `<footer>` landmarks for enhanced accessibility and screen reader support.

---

## 👨‍💻 Developer & Portfolio

This project was engineered as a high-performance demonstration of **modern Next.js 16 full-stack frontend architecture**, conversion-focused UX engineering, and interactive component design.

* **Developer**: [Your Name / Anmol Tiwari]
* **Portfolio**: [https://yourportfolio.dev](https://yourportfolio.dev)
* **GitHub**: [@your-username](https://github.com/your-username)
* **LinkedIn**: [https://linkedin.com/in/your-profile](https://linkedin.com/in/your-profile)
* **Email**: [your.email@example.com](mailto:your.email@example.com)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to fork, customize, and use it in your own portfolio projects!

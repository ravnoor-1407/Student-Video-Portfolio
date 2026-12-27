# 🎬 Ravnoor Kaur — Student Video Portfolio

<p align="center">
  <a href="https://student-video-portfolio.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/Live_Website-Visit_Video_Portfolio-6D28D9?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Video Portfolio on Vercel" />
  </a>
  <a href="https://ravnoor-1407.github.io/ravnoor-1407/" target="_blank">
    <img src="https://img.shields.io/badge/Editorial_Portfolio-GitHub_Pages-0891B2?style=for-the-badge&logo=githubpages&logoColor=white" alt="Editorial Portfolio on GitHub Pages" />
  </a>
  <img src="https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion_12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Web3Forms-Direct_to_Gmail-4C1D95?style=for-the-badge&logo=gmail&logoColor=white" alt="Web3Forms Direct Email" />
  <img src="https://img.shields.io/badge/Status-Live-047857?style=for-the-badge" alt="Status: Live" />
</p>

> 🌐 **Live Production URL:** [https://student-video-portfolio.vercel.app](https://student-video-portfolio.vercel.app)  
> 📄 **Companion Editorial Portfolio:** [https://ravnoor-1407.github.io/ravnoor-1407/](https://ravnoor-1407.github.io/ravnoor-1407/)  
> 📋 **Interactive Resume:** [https://ravnoor-1407.github.io/ravnoor-1407/resume.html](https://ravnoor-1407.github.io/ravnoor-1407/resume.html)

**Ravnoor Kaur — Student Video Portfolio** is a modern, interactive single-page portfolio built to showcase real engineering work, AI/ML experience, and verified credentials through a cinematic hero video stage, tactile pinned cards, scroll-driven motion, 3D-flipping certificates, and real-time direct-to-Gmail contact delivery.

Styled in a cohesive **midnight indigo (`#09061a`), royal purple (`#6d28d9`), electric violet (`#8b5cf6`), cyan (`#22d3ee`), and soft pastel lavender (`#ddd6fe` → `#d4d8fc`)** design system with **Playfair Display** serif headings, **Inter** body typography, and **Space Mono** technical metadata, it complements my editorial GitHub Pages portfolio as the dynamic, video-first showcase.

---

## 📑 Table of Contents

- [✨ Core Capabilities & Page Sections](#-core-capabilities--page-sections)
- [🎨 Design System & Theme Palette](#-design-system--theme-palette)
- [🧠 Architecture & Interactive Flow](#-architecture--interactive-flow)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Structure](#-project-structure)
- [🎥 Replacing or Upgrading the Hero Video](#-replacing-or-upgrading-the-hero-video)
- [📬 Contact Form & Web3Forms Setup](#-contact-form--web3forms-setup)
- [⚙️ Local Setup & Installation Guide](#️-local-setup--installation-guide)
- [🚀 Deployment on Vercel](#-deployment-on-vercel)
- [🎓 What I Learnt](#-what-i-learnt)
- [🤝 Contributing](#-contributing)
- [👤 Author](#-author)

---

## ✨ Core Capabilities & Page Sections

### 1. Preloader & Adaptive Glassmorphic Navbar
- **Smooth Curtain Preloader (`Preloader.jsx`):** Branded midnight-indigo → royal-purple entrance featuring **`Ravnoor.`** in Playfair Display with a glowing cyan accent dot; automatically honors `prefers-reduced-motion`.
- **Section-Aware Navigation (`Navbar.jsx`):** Fixed header that dynamically switches visual tone as you scroll — transparent over the hero video, royal purple translucent over `#about`, frosted pastel lavender (`#ddd6fe/88`) across light sections, and dark midnight glass over `#contact`.
- **Mobile Drawer:** Responsive hamburger menu (`<md`) opening a full-width purple gradient drawer over a blurred dark backdrop.

### 2. Full-Screen Hero Video Stage (`#home`)
- **Seamless Looping Intro Video (`public/assets/hero-video.mp4`):** Autoplaying, looping `8.0 s` (`1344 × 768`, `24 fps`, H.264 + stereo AAC) hero reel with a resilient `readyState >= 2` / `loadeddata` / `canplay` activation handler.
- **Responsive Framing:** Uses `md:object-contain md:object-right-bottom` with a feathered CSS `mask-image` left-edge blend (`.hero-video-blend`) on desktop so the full laptop, wooden table, and headroom remain visible without zoom blur, paired with `object-[79%_top]` and a bottom-up scrim on mobile.
- **Graceful Studio Fallback:** If the MP4 file is removed or fails to load, the hero automatically transitions to a glowing portrait studio card featuring subtle Ken Burns motion and drop-in setup instructions.
- **Interactive Audio Control:** Floating circular **Unmute Reel / Mute Sound** button (starts muted to respect browser autoplay policies).

### 3. Lanyard About Section (`#about`)
- **Tilted Hanging ID Badge:** Tactile black-framed lanyard card displaying portrait, `B.Tech CSE (AI & ML) · LPU`, `8.44` CGPA pill, and period (`2025 – Present`).
- **Profile Summary & Metrics:** Concise introduction highlighting internships at **Times of India (Times Foundation)** and **Uplyx Solutions**, interactive core-tech pills (`React`, `Python`, `FastAPI`, `C++`), and a 4-card verified stats strip (`8.44 CGPA`, `2 Internships`, `19 LeetCode`, `17 PDF Proofs`).
- **Curved Wave Transition:** Smooth SVG wave divider blending into the pastel lavender canvas (`#ddd6fe`).

### 4. Scroll-Driven Expertise Timeline (`#expertise`)
- **Animated S-Curve Path:** Winding dashed SVG path driven by Framer Motion's `useScroll` + `useTransform` (`pathLength`) drawing a royal-purple → cyan gradient down the viewport as you scroll.
- **4 Pinned Capability Cards:** Tilted white cards with recessed metallic pin-hole accents (`01 AI & Machine Learning`, `02 Full-Stack Development`, `03 DSA & Core Engineering`, `04 Cloud & Deployment`) that straighten, lift, and glow lavender-indigo on hover.

### 5. Technical Stack Matrix (`#skills`)
- **2×2 Interactive Grid:** Structured categories covering **Languages**, **AI / ML & RAG**, **Frontend & Backend**, and **Tools, Cloud & CS** with interactive hoverable pill tags.

### 6. Featured Work & Experience (`#projects`)
- **All 4 Public GitHub Repositories in Priority Order:**
  - **Nyaya Sahayak** — Grounded multilingual legal AI assistant (RAG, 13 Indian languages, `Live Demo` + `Source Code`).
  - **LeetCode DSA Solutions** — 19 curated C++ solutions auto-synced via LeetHub with a visual **`11 Easy · 7 Medium · 1 Hard`** difficulty bar.
  - **WebDev Progress Log** — 18-module full-stack engineering archive (HTML/CSS clones, Node.js, Express, EJS, SQL).
  - **CodeCaffeine** — Python terminal-based cafe management system with nested dictionaries & automated billing.
- **Experience & Recognition Strip:** Dedicated cards for **Community Dev Intern** (Times of India, `Jun 2025 – Jul 2026`), **AI / ML Intern** (Uplyx Solutions, `June 2026`), and **Code-A-Haunt 3.0** (CodingBlocks LPU, `March 2026`).
- **System Logs & Portfolio Links:** Quick-access cards to the GitHub profile README repo, editorial GitHub Pages portfolio, and interactive resume.

### 7. 3D-Flip Professional Credentials Marquee (`#certifications`)
- **17 Verified Google Drive PDF Proofs:** Infinite horizontal CSS marquee displaying all verified credentials across IBM (`Artificial Intelligence Fundamentals`, `Generative AI in Action`, `Make Agentic AI Work for You`, `Python for Data Science`), Cisco Networking Academy (Python & C++ + Statements of Achievement), The Times Foundation, Swami Sant Dass Public School, Uplyx Solutions, Infosys Springboard, Coursera, Code-A-Haunt 3.0, NeoColab, and Tech Veda.
- **Interactive Controls:** **Scroll Left**, **Pause / Resume**, and **Scroll Right** circular buttons; hovering or tapping pauses scrolling and **flips each card in 3D** to reveal the dark **`SECURED NODE`** verification back face with direct **`View PDF Certificate ↗`** links.

### 8. Direct-to-Gmail Contact Panel & Footer (`#contact`)
- **Editorial Split Backdrop:** Oversized condensed **`CONTACT`** wordmark overlapping a vibrant royal-purple form panel (`#5b21b6` → `#6d28d9` → `#4c1d95`).
- **Live Web3Forms Dispatch + Confirmation Card:** Sends inquiries straight to Gmail (`shineravnoor.2007@gmail.com`) with structured metadata (`from_name`, subject, explicit `replyto`, IST timestamp, source, and honeypot `botcheck` spam guard), then transitions into an animated **confirmation receipt card** showing the sender's name, reply email, timestamp, and a **`Send Another Message`** button.
- **Resilient Fallbacks:** Automatic pre-filled `mailto:` draft when `VITE_WEB3FORMS_KEY` is unset, plus a one-click **Copy Email** pill with clipboard fallback.
- **Footer:** 3-column monospace metadata bar, giant lowercase **`ravnoor`** centerpiece wordmark, and quick links to email, Editorial Portfolio, and Resume.

---

## 🎨 Design System & Theme Palette

| Token / Role | Value | Usage |
| :--- | :--- | :--- |
| **Midnight Indigo** | `#09061a` / `#06061a` | Hero base, contact backdrop, flipped cert cards, footer |
| **Royal Purple** | `#6d28d9` / `#5b21b6` | Primary brand accent, About section, Contact panel, hover borders |
| **Electric Violet** | `#8b5cf6` / `#c4b5fd` | Italic display highlights, SVG curves, focus glows |
| **Cyan Accent** | `#22d3ee` / `#67e8f9` | Status dots, favicon period, button hover highlights, confirmation badge |
| **Pastel Lavender / Indigo** | `#ddd6fe` → `#d4d8fc` → `#cfc7fc` | `.surface-lavender-a/b/c` section backdrops with subtle purple graph-paper grids |
| **Display Headings** | `Playfair Display` | Main serif & italic headings across Preloader, Hero, About, Expertise, Skills, Projects, Credentials, Confirmation |
| **Body & UI Sans** | `Inter` | Clean readable paragraphs, buttons, cards, and navigation |
| **Monospace & Script** | `Space Mono` / `Caveat` | Eyebrow labels, metadata badges, footer grid, and handwritten section accents |

---

## 🧠 Architecture & Interactive Flow

```mermaid
flowchart TD
    subgraph Entry ["Entry & Shell"]
        A["index.html + public/favicon.svg"] --> B["src/main.jsx"]
        B --> C["src/App.jsx (MotionConfig reducedMotion='user')"]
        C --> D["Preloader.jsx"]
        C --> E["Navbar.jsx (Scroll-aware tone switcher)"]
    end

    subgraph Data ["Single Source of Truth"]
        F["src/data/portfolio.js<br/>Profile · Expertise · Skills · Projects · 17 PDFs"]
    end

    subgraph Sections ["Portfolio Sections"]
        C --> H["Hero.jsx<br/>hero-video.mp4 + Audio Toggle + Studio Fallback"]
        C --> AB["About.jsx<br/>Lanyard ID Card + Metrics + Wave"]
        C --> EX["Expertise.jsx<br/>useScroll / useTransform S-Curve Path"]
        C --> SK["Skills.jsx<br/>2×2 Interactive Stack Grid"]
        C --> PR["Projects.jsx<br/>4 Repos + Experience + System Logs"]
        C --> CT["Certifications.jsx<br/>Infinite Marquee + 3D Flip PDF Proofs"]
        C --> CO["Contact.jsx<br/>Web3Forms API / mailto Fallback + Receipt UI"]
        C --> FO["Footer.jsx<br/>Monospace Grid + Wordmark"]
    end

    F --> H & AB & EX & SK & PR & CT & CO & FO
    CO -->|POST JSON + botcheck| W["api.web3forms.com/submit"]
    W -->|Formatted Inquiry Email| G["Gmail Inbox (shineravnoor.2007@gmail.com)"]
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React `18.3.1` | Component-driven single-page application |
| **Build Tool** | Vite `6` | Instant HMR development server & optimized production bundling |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/vite`) | Custom theme tokens, pastel lavender surfaces, responsive layouts & 3D utilities |
| **Motion** | Framer Motion `12` | Preloader exit, scroll-linked SVG path reveal, view transitions & confirmation card |
| **Icons** | Lucide React `0.469` | Crisp stroke icons for controls, links, audio state, and status feedback |
| **Form Delivery** | Web3Forms API + `mailto:` fallback | Serverless direct-to-Gmail delivery with spam honeypot protection |
| **Branding & Media** | Custom SVG Favicon + H.264/AAC MP4 | Sharp tab icon (`R.`) and seamless looping hero reel |
| **Hosting & CI/CD** | Vercel (GitHub integration) | Automatic production deploys on push to `main` |

---

## 📂 Project Structure

```text
Video Portfolio/
├── public/
│   ├── favicon.svg                           # Branded indigo/purple/cyan "R." tab favicon
│   └── assets/
│       ├── hero-video.mp4                    # 8.0s looping hero reel (1344×768, H.264 + AAC)
│       ├── ravnoor-kaur.jpeg                 # Lanyard ID badge & fallback studio portrait
│       └── ravnoor-portrait-editorial.jpg    # Video poster, OG preview & Apple touch icon
├── src/
│   ├── components/
│   │   ├── Preloader.jsx                     # Animated "Ravnoor." entrance overlay
│   │   ├── Navbar.jsx                        # Scroll-aware header + mobile drawer
│   │   ├── Hero.jsx                          # Video stage, audio toggle & studio fallback
│   │   ├── About.jsx                         # Lanyard card, bio, stats & SVG wave
│   │   ├── Expertise.jsx                     # Scroll-drawn S-curve & 4 pinned cards
│   │   ├── Skills.jsx                        # 2×2 interactive technical stack matrix
│   │   ├── Projects.jsx                      # 4 GitHub repos, experience & system logs
│   │   ├── Certifications.jsx                # Infinite marquee & 3D-flip PDF credentials
│   │   ├── Contact.jsx                       # Web3Forms form, confirmation card & copy email
│   │   └── Footer.jsx                        # Monospace metadata & lowercase wordmark
│   ├── data/
│   │   └── portfolio.js                      # Single source of truth (all content & 17 PDF URLs)
│   ├── App.jsx                               # Root layout inside MotionConfig
│   ├── index.css                             # Tailwind v4 tokens, grids, pastel surfaces, 3D flip
│   └── main.jsx                              # ReactDOM entry point
├── .env.example                              # Optional VITE_WEB3FORMS_KEY documentation
├── .gitignore
├── index.html                                # Metadata, favicon & Google Fonts
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎥 Replacing or Upgrading the Hero Video

The hero section automatically loads `/assets/hero-video.mp4` with zero code changes:

1. Export a landscape `.mp4` clip (**H.264 video + AAC audio**, recommended `1080p` or `4K` under ~`15–20 MB` for fast mobile loading).
2. Replace:
   ```text
   public/assets/hero-video.mp4
   ```
3. Commit and push to `main` — Vercel redeploys automatically.

**Current Hero Clip Specs:**
- Duration: `8.0 s` (`24 fps`, `192` frames)
- Video: `avc1` (H.264), `1344 × 768`, `~4.00 Mbps`
- Audio: `mp4a` (AAC), stereo `2 ch`, `32 kHz`, `~191 kbps`
- File size: `4.02 MB`

*(Tip: Keeping the subject positioned on the right third over a dark midnight-indigo/purple backdrop ensures maximum contrast behind the hero text on desktop and crisp framing via `object-[79%_top]` on mobile.)*

---

## 📬 Contact Form & Web3Forms Setup

The contact form works out of the box in two modes:

| Mode | Condition | Behavior |
| :--- | :--- | :--- |
| **Direct-to-Gmail (Active on Vercel)** | `VITE_WEB3FORMS_KEY` is set | Posts straight to `api.web3forms.com/submit` with structured fields, `Reply-To` header, IST timestamp & honeypot `botcheck`, then displays an animated confirmation receipt card. |
| **Offline / Fallback** | `VITE_WEB3FORMS_KEY` is blank | Opens a pre-filled `mailto:shineravnoor.2007@gmail.com` draft with the visitor's name, email & message + one-click Copy Email button. |

To configure locally, copy `.env.example` to `.env.local` and set:
```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
```

*(Never commit `.env.local` or paste your key in source files — set it inside **Vercel → Project Settings → Environment Variables** for production.)*

---

## ⚙️ Local Setup & Installation Guide

### Prerequisites
- **Node.js 18+** and **npm**
- **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/ravnoor-1407/Student-Video-Portfolio.git
cd Student-Video-Portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

### 4. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```

---

## 🚀 Deployment on Vercel

1. Push changes to the `main` branch of [`ravnoor-1407/Student-Video-Portfolio`](https://github.com/ravnoor-1407/Student-Video-Portfolio).
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Vite auto-detects `npm run build` → `dist`).
3. Add `VITE_WEB3FORMS_KEY` under **Settings → Environment Variables** (select **Production & Preview**).
4. Click **Deploy** — future pushes to `main` redeploy automatically.

---

## 🎓 What I Learnt

Building this portfolio strengthened practical skills in:
- **Scroll & Interaction Choreography:** Connecting Framer Motion scroll progress (`useScroll` / `useTransform`) to custom SVG paths alongside accessible `prefers-reduced-motion` support.
- **Responsive Media Engineering:** Handling browser autoplay policies, video load race conditions (`readyState`), edge-feathered `mask-image` blending, and separate desktop/mobile framing rules.
- **Tailwind CSS v4 Cascade Discipline:** Layering custom pastel gradients and architectural graph-paper grids cleanly without utility overrides.
- **Serverless UX Patterns:** Delivering real-time emails with Web3Forms, spam honeypots, instant `mailto:` fallbacks, and tactile confirmation receipt states.

---

## 🤝 Contributing

Suggestions, bug reports, and UI ideas are always welcome:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-idea`).
3. Commit your changes (`git commit -m "feat: describe your change"`).
4. Push to the branch (`git push origin feature/your-idea`).
5. Open a Pull Request.

---

## 👤 Author

**Ravnoor Kaur**  
B.Tech CSE (AI & ML) · Lovely Professional University (`2025 – Present`, `8.44 CGPA`)

[![GitHub](https://img.shields.io/badge/GitHub-ravnoor--1407-181717?style=for-the-badge&logo=github)](https://github.com/ravnoor-1407)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ravnoor-kaur-rk2007/)
[![Portfolio](https://img.shields.io/badge/Editorial_Portfolio-Visit-6D28D9?style=for-the-badge&logo=githubpages&logoColor=white)](https://ravnoor-1407.github.io/ravnoor-1407/)
[![Email](https://img.shields.io/badge/Email-Contact_Me-0891B2?style=for-the-badge&logo=gmail&logoColor=white)](mailto:shineravnoor.2007@gmail.com)

---

<p align="center">
  <b>🎬 Ravnoor Kaur — Student Video Portfolio</b><br>
  <i>Building grounded AI assistants and clean, fast full-stack web applications.</i>
</p>

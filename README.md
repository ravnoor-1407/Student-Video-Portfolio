# 🎬 Student Video Portfolio

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)

> 🌐 **Live Site:** [https://student-video-portfolio.vercel.app](https://student-video-portfolio.vercel.app)  
> 📄 **Editorial Portfolio:** [https://ravnoor-1407.github.io/ravnoor-1407/](https://ravnoor-1407.github.io/ravnoor-1407/)


## 📖 About
**Student Video Portfolio** is an interactive, video-first portfolio built using React 18, Vite 6, Tailwind CSS v4, and Framer Motion 12. It showcases my projects, internships, technical skills, and verified certifications through a bottom-to-top animated entrance preloader, a full-bleed looping hero reel, soft ambient background music after the hero section, balanced soft-medium purple/indigo surfaces, Playfair Display headings, scroll-driven animations, and a live direct-to-Gmail contact form.  
This project was created to complement my static editorial portfolio with a modern, motion-rich web experience deployed on Vercel.


## 🧠 Prerequisite Knowledge
To understand the codebase, the reader should be familiar with the following concepts:
* **HTML, CSS & JavaScript (ES6+):** Semantic markup, ES modules, async/await, and DOM events.
* **React Fundamentals:** Functional components, props, `useState`, `useEffect`, and `useRef`.
* **Tailwind CSS v4:** Utility-first styling, responsive breakpoints, `@theme` tokens, and custom CSS classes.
* **Browser Media & Observer APIs:** HTML5 `<video>` / `<audio>` playback rules, `IntersectionObserver`, `requestAnimationFrame`, and `fetch`.
* **Node.js & npm:** Installing packages and running Vite dev/build scripts.


## 🚀 Features
* **Bottom-to-Top Fill Wipe Preloader:** Opens on a royal purple radial curtain (`#5b21b6` → `#3b0764`) with **`Ravnoor.`** in Playfair Display filling upward via `clip-path` in crisp white with a cyan (`#22d3ee`) dot (`~1.55 s`, honoring `prefers-reduced-motion`).
* **Full-Bleed Hero Video Stage:** Plays a looping `8.0 s` intro reel (`hero-video.mp4`, `1344×768` H.264 + AAC) at natural scale (`object-cover object-[79%_top] md:object-[68%_18%]`) with a subtle brightness lift (`brightness-[1.08] contrast-[1.02] saturate-[1.02]`), a light readability scrim, and a fallback studio portrait if the video is unavailable.
* **Smart Hero Audio Control:** Attempts unmuted playback on load (with muted fallback + first-interaction unmute for strict browsers), offers a translucent glass audio toggle button on the right, auto-mutes when scrolling past `#home`, and restores audio when returning unless manually muted.
* **Soft Ambient Background Music:** Plays a looping ambient MP3 (`ambient-music.mp3`, `02:06`, `320 kbps`, `preload="metadata"`) once you scroll past the hero section. Capped at a whisper-soft **`14%` default volume** with smooth ease-in-out fade-in (`1.4 s`) and fade-out (`0.65 s`), plus a bottom-right **`Ambient On` / `Play Music`** pill with animated equalizer bars and an expandable volume slider (`0%–40%`).
* **Bidirectional Portfolio Switcher:** Navbar link (`Editorial ↗`) connecting directly to my GitHub Pages editorial portfolio (and `Video Portfolio ↗` on Pages linking right back).
* **Balanced Purple & Indigo Theme:** Features cohesive soft-medium purple/indigo architectural graph-paper surfaces (`#c4b5fd` → `#bdb2fc` → `#aea2fa`), crisp Playfair Display headings, Space Mono metadata labels, branded **`R.`** SVG favicon, and purple border/glow hover states across cards.
* **Scroll-Aware Navigation:** Fixed glassmorphic navbar that adapts its surface and button styles across the hero (translucent glass `Hire Me` pill), purple About band, lavender sections, and dark Contact panel, plus a responsive mobile drawer.
* **Lanyard About Section:** Tilted hanging ID card with verified academics (`8.44 CGPA`, LPU), internship highlights, and core stats.
* **Scroll-Driven Expertise Curve:** Animated SVG S-curve path connecting four pinned capability cards (`AI & ML`, `Full-Stack`, `DSA`, `Cloud & Deployment`).
* **Projects, Experience & Preview Modal:** Pinned cards for all 4 featured GitHub repositories (`Nyaya Sahayak`, `LeetCode DSA Solutions` with `11E / 7M / 1H` bar, `WebDev Progress Log`, `CodeCaffeine`) with an interactive **Preview** modal (`Escape`/backdrop close), internship & hackathon highlights, and links to my GitHub profile, Editorial Portfolio, and Interactive Resume.
* **Filterable 3D-Flip Credentials Marquee:** Infinite scrolling marquee displaying all **17 verified Google Drive PDF proofs** (including the **CDP Appreciation Certificate** from *Government Senior Secondary School, Jagatpur Jattan*) with category filter pills (`All`, `AI & IBM`, `Internships & CDP`, `Coding & Labs`, `Hackathon`), pause/scroll controls, and hover/tap 3D flip cards.
* **SEO & Social Sharing Cards:** Complete Open Graph, Twitter Card, canonical URL, and `Person` JSON-LD metadata in `index.html`.
* **Direct-to-Gmail Contact Form:** Powered by **Web3Forms** with a `mailto:` fallback, honeypot spam guard, one-click copy email pill, and an animated confirmation receipt card displaying sender details and an IST timestamp.
* **Connect With Me Footer:** Complete 3×2 directory featuring Email, GitHub, LinkedIn, Editorial Portfolio, Resume, and the Google Drive Certificates folder.


## 🛠️ Technical Concepts Used
This project implements several core frontend engineering concepts:

### 1. HTML5 Video & Audio Autoplay Handling
Modern browsers restrict unmuted autoplay before a user interacts with the page.
* *Usage:* Both `Hero.jsx` and `AmbientMusic.jsx` attempt playback cleanly, catch autoplay rejections without errors, and unlock automatically on the first `pointerdown`, `touchend`, `click`, or `keydown` gesture (while ignoring clicks on their own toggle buttons to prevent double-toggling).

### 2. Smooth `requestAnimationFrame` Audio Fading & Handoff
Prevents abrupt volume cuts when transitioning between the hero video voiceover and the ambient background track.
* *Usage:* `AmbientMusic.jsx` ramps audio volume using a cubic ease-in-out curve (`0` ↔ `0.14`) and uses a monotonic fade token (`fadeTokenRef`) plus a `pastHeroRef` check after `await audio.play()` so fast scrolling never causes race conditions or overlapping audio.

### 3. `IntersectionObserver` Scroll Orchestration
Reacts automatically when the hero section enters or leaves the viewport without heavy scroll event listeners.
* *Usage:* `Hero.jsx` (`threshold: 0.25`) auto-mutes the reel when scrolled past, while `AmbientMusic.jsx` (`threshold: 0.2`) gently fades in the background ambience and shows the bottom-right equalizer pill.

### 4. Framer Motion Choreography & Clip-Path Reveals
Used for the curtain preloader, SVG scroll paths, confirmation receipts, and accessible motion defaults.
* *Usage:* `Preloader.jsx` animates `clipPath` from `inset(100% 0% 0% 0%)` to `inset(0% 0% 0% 0%)` before sliding up. `Expertise.jsx` binds `useScroll` + `useTransform` to an SVG `pathLength`, all wrapped inside `<MotionConfig reducedMotion="user">`.

### 5. Tailwind CSS v4 & Custom Theme Surfaces
Combines utility classes with dedicated CSS classes so gradients and architectural grids never override each other.
* *Usage:* `.surface-lavender-a/b/c` in `src/index.css` layer purple grid lines over `#c4b5fd` → `#bdb2fc` → `#aea2fa` gradients, paired with `Playfair Display` headings via `.font-display` and `Space Mono` labels via `font-mono`.

### 6. Single Source of Truth Data Modeling
All profile copy, project cards, skills, experience items, system logs, and verified Google Drive PDF URLs live in one module for easy maintenance.
* *Usage:* `src/data/portfolio.js` feeds `Hero`, `About`, `Expertise`, `Skills`, `Projects`, `Certifications`, `Contact`, and `Footer`.

### 7. Serverless Form Dispatch & Fallback
Allows static Vercel hosting to deliver real emails directly to Gmail without maintaining a custom backend.
* *Usage:* `Contact.jsx` sends structured fields (`from_name`, `subject`, `replyto`, IST timestamp, `botcheck`) to `api.web3forms.com/submit` when `VITE_WEB3FORMS_KEY` is configured, and gracefully opens a pre-filled `mailto:` draft otherwise.


## 📂 Project Structure
```text
Student-Video-Portfolio/
├── public/
│   ├── favicon.svg                           # Branded purple/cyan "R." tab icon
│   └── assets/
│       ├── ambient-music.mp3                 # Looping ambience track (02:06, 320 kbps, 9.08 MB)
│       ├── hero-video.mp4                    # 8.0s hero intro reel (1344×768, H.264 + AAC)
│       ├── ravnoor-kaur.jpeg                 # Lanyard ID badge & fallback portrait
│       └── ravnoor-portrait-editorial.jpg    # Video poster & social preview image
├── src/
│   ├── components/
│   │   ├── Preloader.jsx                     # "Ravnoor." bottom-to-top fill wipe curtain
│   │   ├── Navbar.jsx                        # Adaptive glassmorphic header & mobile drawer
│   │   ├── Hero.jsx                          # Full-bleed video stage, audio toggle & auto-mute
│   │   ├── AmbientMusic.jsx                  # Soft fading background MP3 player & equalizer pill
│   │   ├── About.jsx                         # Lanyard card, bio & metrics strip
│   │   ├── Expertise.jsx                     # Scroll-drawn S-curve & pinned cards
│   │   ├── Skills.jsx                        # 2×2 interactive tech stack grid
│   │   ├── Projects.jsx                      # GitHub repos, experience & system logs
│   │   ├── Certifications.jsx                # Infinite 3D-flip PDF marquee (17 proofs)
│   │   ├── Contact.jsx                       # Web3Forms form & confirmation receipt card
│   │   └── Footer.jsx                        # Wordmark & 3×2 Connect With Me directory
│   ├── data/
│   │   └── portfolio.js                      # All profile, project & certificate data
│   ├── App.jsx                               # Main layout, MotionConfig & AmbientMusic mount
│   ├── index.css                             # Tailwind v4, purple surfaces & 3D flip styles
│   └── main.jsx                              # React entry point
├── .env.example                              # Optional VITE_WEB3FORMS_KEY template
├── index.html                                # Fonts, favicon & SEO metadata
├── package.json                              # Dependencies & npm scripts
├── vite.config.js                            # Vite + Tailwind v4 configuration
└── README.md                                 # Project documentation
```

**Data Schema inside `src/data/portfolio.js`:**
```js
export const profile = { name, role, university, email, links, stats, academics };
export const expertiseItems = [ { number, tag, title, description, highlights, tilt } ];
export const skillGroups = [ { title, subtitle, skills } ];
export const featuredProjects = [ { kicker, title, description, tags, metrics, repoUrl, demoUrl } ];
export const systemLogs = [ { title, subtitle, badge, url } ];
export const experienceHighlights = [ { role, org, period, detail } ];
export const certifications = [ { id, category, title, issuer, date, pdfUrl } ]; // 17 PDFs
```


## 💻 How to Run the Project
### 1. Clone the Repository
```bash
git clone https://github.com/ravnoor-1407/Student-Video-Portfolio.git
```
### 2. Navigate to the Directory
```bash
cd Student-Video-Portfolio
```
### 3. Install Dependencies
```bash
npm install
```
### 4. *(Optional)* Configure Direct Email Delivery
Copy `.env.example` to `.env.local` and add your free [Web3Forms](https://web3forms.com/) key:
```env
VITE_WEB3FORMS_KEY=your_access_key_here
```
### 5. Start the Development Server
```bash
npm run dev
```
### 6. Build for Production
```bash
npm run build
npm run preview
```


## 🎓 What I Learnt
Building **Student Video Portfolio** helped me understand:
* **Responsive Media Framing & Tone:** Keeping a full-bleed hero video natural and crisp on desktop (`md:object-[68%_18%]`) and mobile (`object-[79%_top]`) with subtle brightness tuning (`brightness-[1.08]`) instead of harsh oversaturation.
* **Dual-Audio Coordination:** Combining an unmuted hero voiceover reel with a whisper-soft looping ambient track (`14%` volume, `preload="metadata"`) via `IntersectionObserver` and smooth `requestAnimationFrame` fades so the two tracks never collide.
* **Preloader & Motion Polish:** Creating an intentional bottom-to-top `clip-path` wipe reveal with Framer Motion while respecting `prefers-reduced-motion`.
* **CSS Cascade in Tailwind v4:** Layering architectural grids and gradients inside dedicated classes (`.surface-lavender-a/b/c`) so backgrounds, contrast, and hover states stay consistent across every section.
* **Zero-Backend Deployment:** Shipping a full Vite SPA with live Web3Forms Gmail delivery and automatic redeploys on Vercel.


## 🤝 Contributing
Contributions are welcome! If you have ideas for improvements (like adding a higher-resolution reel or new interactive sections):
1. Fork the repository.
2. Create a new branch (`git checkout -b feature-branch`).
3. Commit your changes (`git commit -m "feat: add improvement"`).
4. Push to the branch (`git push origin feature-branch`).
5. Open a Pull Request.


## 👤 Author

~ Ravnoor Kaur

[![GitHub](https://img.shields.io/badge/GitHub-ravnoor--1407-181717?style=for-the-badge&logo=github)](https://github.com/ravnoor-1407)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ravnoor-kaur-rk2007/)
[![Portfolio](https://img.shields.io/badge/Editorial_Portfolio-Visit-6D28D9?style=for-the-badge&logo=githubpages&logoColor=white)](https://ravnoor-1407.github.io/ravnoor-1407/)
[![Live Demo](https://img.shields.io/badge/Video_Portfolio-Live-0891B2?style=for-the-badge&logo=vercel&logoColor=white)](https://student-video-portfolio.vercel.app)

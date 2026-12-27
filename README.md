# 🎬 Student Video Portfolio

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)

> 🌐 **Live Site:** [https://student-video-portfolio.vercel.app](https://student-video-portfolio.vercel.app)  
> 📄 **Editorial Portfolio:** [https://ravnoor-1407.github.io/ravnoor-1407/](https://ravnoor-1407.github.io/ravnoor-1407/)


## 📖 About
**Student Video Portfolio** is an interactive, video-first portfolio built using React, Vite, Tailwind CSS v4, and Framer Motion. It presents my projects, internships, technical skills, and verified certifications through a cinematic looping hero reel, pastel lavender/indigo surfaces, Playfair Display headings, scroll-driven animations, and a live direct-to-Gmail contact form.  
This project was created to complement my static editorial portfolio with a modern, motion-rich web experience deployed on Vercel.


## 🧠 Prerequisite Knowledge
To understand the codebase, the reader should be familiar with the following concepts:
* **HTML, CSS & JavaScript (ES6+):** Semantic markup, modules, async/await, and DOM events.
* **React Fundamentals:** Functional components, props, `useState`, `useEffect`, and `useRef`.
* **Tailwind CSS:** Utility-first styling, responsive breakpoints, and custom CSS layers.
* **Browser APIs:** HTML5 `<video>` playback rules, `IntersectionObserver`, and `fetch`.
* **Node.js & npm:** Installing packages and running Vite dev/build scripts.


## 🚀 Features
* **Cinematic Hero Video Stage:** Plays a looping `8.0 s` intro reel (`hero-video.mp4`) with seamless desktop edge blending, mobile portrait framing, and a fallback studio portrait if the video is missing.
* **Smart Audio Control:** Attempts unmuted playback on load (with muted fallback + first-interaction unmute for strict browsers), auto-mutes when scrolling past the hero, and restores audio when returning unless manually muted.
* **Scroll-Aware Navigation:** Fixed glassmorphic navbar that adapts its colors across the hero, purple About band, pastel lavender sections, and dark Contact panel, plus a responsive mobile drawer.
* **Lanyard About Section:** Tilted hanging ID card with verified academics (`8.44 CGPA`, LPU), internship highlights, and core stats.
* **Scroll-Driven Expertise Curve:** Animated SVG S-curve path connecting four pinned capability cards (`AI & ML`, `Full-Stack`, `DSA`, `Cloud & Deployment`).
* **Projects & Experience Showcase:** Pinned cards for all 4 featured GitHub repositories (`Nyaya Sahayak`, `LeetCode DSA Solutions` with `11E / 7M / 1H` bar, `WebDev Progress Log`, `CodeCaffeine`), experience highlights, and quick links.
* **3D-Flip Credentials Marquee:** Infinite scrolling marquee displaying all **17 verified Google Drive PDF proofs** with pause/scroll controls and hover/tap 3D flip cards.
* **Direct-to-Gmail Contact Form:** Powered by **Web3Forms** with a `mailto:` fallback, honeypot spam guard, one-click copy email pill, and an animated confirmation receipt card.
* **Connect With Me Footer:** Complete link directory featuring Email, GitHub, LinkedIn, Editorial Portfolio, Resume, and Google Drive Certificates.


## 🛠️ Technical Concepts Used
This project implements several core frontend engineering concepts:

### 1. HTML5 Video Lifecycle & Autoplay Handling
Modern browsers restrict unmuted autoplay before a user interacts with the page.
* *Usage:* `Hero.jsx` handles `readyState >= 2`, `loadeddata`, and `canplay` events cleanly, falls back to muted autoplay if blocked, and unmutes seamlessly on the first click, tap, or keypress.

### 2. IntersectionObserver (Scroll-Aware Audio)
Used to react automatically when sections enter or leave the viewport without expensive scroll listeners.
* *Usage:* When less than 25% of `#home` remains visible, the video automatically mutes; scrolling back up restores audio unless the user manually clicked **Mute Sound**.

### 3. Framer Motion Scroll Animations
Used for smooth curtain preloader transitions, confirmation receipts, and SVG stroke reveals.
* *Usage:* `useScroll` + `useTransform` drive the `pathLength` of the S-curve SVG inside `Expertise.jsx`, wrapped inside `<MotionConfig reducedMotion="user">`.

### 4. Tailwind CSS v4 & Custom Theme Surfaces
Combines utility classes with dedicated CSS classes to keep gradients and graph-paper grids crisp.
* *Usage:* `.surface-lavender-a/b/c` render pastel lavender/indigo backgrounds (`#ddd6fe` → `#d4d8fc` → `#cfc7fc`) with purple borders and hover glows on every card, paired with `Playfair Display` headings via `.font-display`.

### 5. Single Source of Truth Data Modeling
All profile copy, project cards, skills, and verified Google Drive PDF URLs live in one module for easy updates.
* *Usage:* `src/data/portfolio.js` feeds `Hero`, `About`, `Expertise`, `Skills`, `Projects`, `Certifications`, `Contact`, and `Footer`.

### 6. Serverless Form Dispatch & Fallback
Allows static Vercel hosting to deliver real emails directly to Gmail without maintaining a custom backend.
* *Usage:* `Contact.jsx` sends structured fields (`from_name`, `subject`, `replyto`, IST timestamp, `botcheck`) to `api.web3forms.com/submit` when `VITE_WEB3FORMS_KEY` is configured, and gracefully opens a pre-filled `mailto:` draft otherwise.


## 📂 Project Structure
```text
Student-Video-Portfolio/
├── public/
│   ├── favicon.svg                           # Branded purple/cyan "R." tab icon
│   └── assets/
│       ├── hero-video.mp4                    # 8.0s hero intro reel (1344×768, H.264 + AAC)
│       ├── ravnoor-kaur.jpeg                 # Lanyard ID badge & fallback portrait
│       └── ravnoor-portrait-editorial.jpg    # Video poster & social preview image
├── src/
│   ├── components/
│   │   ├── Preloader.jsx                     # "Ravnoor." entrance curtain
│   │   ├── Navbar.jsx                        # Adaptive header & mobile drawer
│   │   ├── Hero.jsx                          # Video stage, audio toggle & auto-mute
│   │   ├── About.jsx                         # Lanyard card, bio & metrics strip
│   │   ├── Expertise.jsx                     # Scroll-drawn S-curve & pinned cards
│   │   ├── Skills.jsx                        # 2×2 interactive tech stack grid
│   │   ├── Projects.jsx                      # GitHub repos, experience & links
│   │   ├── Certifications.jsx                # Infinite 3D-flip PDF marquee
│   │   ├── Contact.jsx                       # Web3Forms form & confirmation card
│   │   └── Footer.jsx                        # Wordmark & Connect With Me directory
│   ├── data/
│   │   └── portfolio.js                      # All profile, project & certificate data
│   ├── App.jsx                               # Main page layout & MotionConfig
│   ├── index.css                             # Tailwind v4, pastel surfaces & 3D styles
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
export const expertiseItems = [ { number, tag, title, description, highlights } ];
export const skillGroups = [ { title, subtitle, skills } ];
export const featuredProjects = [ { kicker, title, description, tags, repoUrl, demoUrl } ];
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
* **Responsive Media Design:** Blending widescreen video seamlessly on laptop screens (`md:object-contain` + CSS `mask-image`) while keeping the subject framed cleanly on mobile (`object-[79%_top]`).
* **Browser Autoplay & Audio UX:** Handling browser audio restrictions gracefully and pairing them with `IntersectionObserver` for scroll-aware muting.
* **Motion Choreography:** Synchronizing scroll progress, 3D CSS flips, infinite marquees, and accessible `prefers-reduced-motion` preferences.
* **Styling Architecture:** Managing Tailwind CSS v4 layers cleanly so custom gradients, grids, and hover states never conflict.
* **Zero-Backend Deployment:** Shipping a full Vite SPA with live Web3Forms Gmail delivery and automatic redeploys on Vercel.


## 🤝 Contributing
Contributions are welcome! If you have ideas for improvements (like adding a 1080p/4K reel or new interactive sections):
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

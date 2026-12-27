# Ravnoor Kaur — Video Portfolio

Interactive video portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, styled in Ravnoor's signature royal purple, midnight indigo, and cyan palette.

## Features
- **Hero Video Stage (`#home`)**: Drop-in `public/assets/hero-video.mp4` support with autoplay, loop, mute/unmute audio toggle, and an automatic editorial portrait studio backdrop until the video file is added.
- **Lanyard About Section (`#about`)**: Royal purple wave-divided section with a tilted ID badge card, verified academics, and internship highlights.
- **Scroll-Driven Expertise (`#expertise`)**: Winding dashed S-curve animated on scroll linking 4 pinned capability cards.
- **Technical Stack (`#skills`)**: 2×2 interactive skill matrix covering Languages, AI/ML & RAG, Frontend/Backend, and Tools/Cloud/CS.
- **Featured Work (`#projects`)**: Pinned project cards for all 4 public GitHub repos (`Nyaya Sahayak`, `LeetCode DSA Solutions` with difficulty bar, `WebDev Progress Log`, `CodeCaffeine`) plus experience highlights and portfolio links.
- **3D-Flip Credentials Marquee (`#certifications`)**: All 17 verified Google Drive PDF proofs in a smooth infinite marquee with pause/scroll controls and hover/tap 3D flip.
- **Smart Contact Panel (`#contact`)**: Giant backdrop wordmark, offset purple panel, one-click copy email, optional `VITE_WEB3FORMS_KEY` live dispatch, and instant `mailto:` fallback.

## Adding Your Hero Video (`public/assets/hero-video.mp4`)
1. Record or generate a 15–25 second 16:9 landscape `.mp4` intro clip (recommended: H.264, 1080p, under 15 MB).
2. Save it to:
   ```
   public/assets/hero-video.mp4
   ```
3. Refresh or redeploy — the `<video>` element automatically activates with autoplay, looping, and the **Unmute Reel / Mute Sound** toggle!

### Suggested 15–20 Second Intro Script
> "Hi, I'm Ravnoor Kaur — a B.Tech CSE student specializing in AI and ML at Lovely Professional University. I build grounded AI assistants like Nyaya Sahayak, clean full-stack web apps, and solve problems in C++. Scroll down to explore my work, credentials, and let's build something impactful together."

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to Vercel
1. Create a new GitHub repository (e.g., `ravnoor-video-portfolio`).
2. Push this folder:
   ```bash
   git remote add origin https://github.com/ravnoor-1407/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Import the repository in **Vercel** — Vite settings are auto-detected (`npm run build`, output `dist`).
4. *(Optional)* Add `VITE_WEB3FORMS_KEY` in Vercel Environment Variables if you want in-page email delivery without opening a mail client.

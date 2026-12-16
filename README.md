# Fareen Khan – Portfolio Website

A single-page, dark-mode portfolio built with React, Vite, TypeScript and Tailwind CSS. It features a sticky sidebar, scrollable main content, a custom mouse spotlight effect, and live “Now Playing” data pulled from the Stats.fm API.

---

## Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  

---

## Features

- **Responsive Design**  
  On small screens everything stacks vertically; on large screens you get a two-column layout with a sticky sidebar and independently scrollable content.

- **Dark Mode**  
  Dark theme enabled by default, with CSS custom properties for easy theming.

- **Spotify Now-Playing**  
  Fetches your current or most-recent track from the Stats.fm API and refreshes every few seconds while the tab is visible.

- **Dynamic Projects & Work**  
  Pulls project and work entries from Firestore, ordered newest → oldest.

- **Custom Mouse Spotlight**  
  A radial “spotlight” follows your cursor, revealing a dotted background pattern.

---

## Tech Stack

- **Framework:** Vite + React + TypeScript  
- **Styling:** Tailwind CSS + shadcn/ui components  
- **State & Data:** Firestore (Firebase) for Projects & Work; Stats.fm API for Spotify  
- **Build & Deploy:** Vercel (or any static-hosting)  
- **Animations & Effects:** CSS custom properties, React hooks


---

## Running locally

```bash
npm install
npm run dev
```

Create a `.env` file in the project root with your Firebase web config:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.

## Project structure

```
src/
  data/profile.ts         name, title, links, bio, stats.fm user — edit content here
  components/
    Sidebar.tsx           name, social links, now-playing
    NowPlaying.tsx        stats.fm "now playing" card
    MouseFollower.tsx     drives the cursor spotlight CSS variables
    SurfaceCard.tsx       shared hover card
    TechBadges.tsx        shared tech/language badges
    sections/             Bio, Work, Projects
    ui/                   shadcn/ui primitives
  hooks/
    useFirestoreCollection.ts   typed Firestore fetch with loading/error state
    useNowPlaying.ts            stats.fm polling (pauses when tab is hidden)
  lib/                    firebase setup, Firestore converters, types, formatting
```

Firestore collections: `work` (ordered by `start_date`) and `portfolio` (ordered by `created_at`).

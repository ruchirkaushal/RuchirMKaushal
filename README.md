# Ruchir M Kaushal — 3D Portfolio

This is my personal 3D portfolio built with React, TypeScript, Three.js, React Three Fiber, and GSAP. It features a physics-based interactive tech stack, animated project showcases, an EmailJS-integrated contact form, and Vercel Analytics.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)

## Features

- Responsive one-page portfolio layout with smooth scroll-driven transitions.
- 3D physics-based tech stack visualization powered by React Three Fiber and Rapier.
- GSAP-powered animations and custom cursor interactions.
- Project showcase with card-grid layout.
- EmailJS-integrated contact form that delivers messages directly to Gmail.
- Vercel Web Analytics for real-time visitor insights.

## Tech Stack

### Core

- React 18
- TypeScript
- Vite

### Animation and 3D

- GSAP + `@gsap/react`
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`
- `@react-three/rapier`

### Supporting Libraries

- `react-icons`
- `react-fast-marquee`
- `@emailjs/browser`
- `@vercel/analytics`

## Project Structure

```text
.
├── public/
│   ├── images/        # Project & tech stack images
│   └── models/        # 3D character model and environment
├── src/
│   ├── components/
│   │   ├── Character/ # 3D scene + character logic
│   │   ├── styles/    # Component CSS files
│   │   ├── About.tsx
│   │   ├── Career.tsx
│   │   ├── Contact.tsx
│   │   ├── Landing.tsx
│   │   ├── MainContainer.tsx
│   │   ├── Navbar.tsx
│   │   ├── TechStack.tsx
│   │   ├── WhatIDo.tsx
│   │   └── Work.tsx
│   ├── context/       # Global providers (loading state, etc.)
│   ├── data/          # Static data/content definitions
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd 3d-portfolio-main
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the local development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## Available Scripts

- `npm run dev` — Starts the Vite dev server.
- `npm run build` — Type-checks and builds the production bundle.
- `npm run preview` — Serves the production build locally.
- `npm run lint` — Runs ESLint checks.

## Deployment

1. Build for production:

   ```bash
   npm run build
   ```

2. Preview the build locally:

   ```bash
   npm run preview
   ```



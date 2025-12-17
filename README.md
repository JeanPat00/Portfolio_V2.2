# Personal Portfolio Website

This repository contains my personal portfolio website built with **React + Vite**. The site is designed as a full‑screen, section‑based experience inspired by modern Figma‑style layouts, focusing on clarity, smooth interaction, and project‑driven storytelling.

## Features

- Full‑screen section layout (Hero / About / Projects / Contact)
- Seamless auto‑scrolling project image marquee
- Modular React architecture (sections, cards, demos)
- Light / Dark theme toggle
- Bilingual support (EN / 中文)
- Interactive project demos rendered in the browser
- Responsive design for desktop and mobile

## Project Structure

```text
src/
├─ sections/           # Page sections (Hero, About, Projects, Contact, etc.)
│  ├─ Hero/
│  ├─ About/
│  ├─ Projects/
│  │  ├─ Projects.jsx
│  │  ├─ projects.css
│  │  ├─ cards/        # Project cards
│  │  └─ demos/        # Interactive demos
│  └─ Contact/
├─ assets/
│  ├─ pics/            # Images and certificates
│  └─ i18n/            # Language configuration
├─ App.jsx
├─ App.css
├─ index.css
└─ main.jsx
```

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Modular CSS (per‑section styles)
- **Animation:** CSS + requestAnimationFrame
- **Internationalization:** Custom i18n configuration

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Notes

This project is continuously evolving as new projects and demos are added. The structure is designed to allow easy expansion by simply dropping new cards, demos, or assets into the corresponding folders.



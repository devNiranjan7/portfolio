<div align="center">

# Dev Niranjan · Portfolio

**Full-stack developer, learning to teach machines.**

![Next.js](https://img.shields.io/badge/Next.js-16-151515?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-151515?logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-151515?logo=tailwindcss&logoColor=38BDF8)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-151515?logo=vercel&logoColor=white)

<img src="docs/home.webp" alt="Home page" width="900">

</div>

## Contents
- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Customisation](#customisation)
- [Contact form](#contact-form)
- [Deployment](#deployment)
- [Contact](#contact)

## Overview
My personal portfolio: who I am, the tools I use and the projects I have built. It is a fully static site with a warm charcoal theme, documented in [DESIGN.md](DESIGN.md).

## Features
- **Responsive** layout for phones, tablets and desktops
- **Hero** with portrait, resume link that opens in a new tab, and a small question box
- **About**, tabbed **tech stack**, stacked **featured projects** and a **contact form**
- **All projects** page at `/projects`
- **Accessible** focus states, and animations that respect "reduce motion"
- Custom **404** page, favicon and link-preview tags

<div align="center"><img src="docs/projects.webp" alt="All projects page" width="900"></div>

## Tech stack
| Area | Tools |
|---|---|
| Framework | Next.js (App Router, static export), React |
| Styling | Tailwind CSS v4 |
| Fonts | Geist, Space Grotesk (self-hosted) |
| Forms | Web3Forms (optional) |
| Hosting | Vercel |

## Getting started
**Requirements:** Node.js 20.9 or newer, and npm.

```bash
git clone https://github.com/devNiranjan7/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To build the static site into `out/`, run `npm run build`.

## Project structure
```
.
├── app/                # Pages, global styles, favicon
│   ├── projects/       # /projects page
│   ├── layout.js
│   ├── page.js         # Home page
│   └── not-found.js
├── components/         # Navbar, footer, portrait, skills, contact form, etc.
├── data/portfolio.js   # Email, links, skills, projects
├── docs/               # README screenshots
├── public/             # Photo and resume
├── .env.example        # Format for the form key
└── DESIGN.md           # Colours, type, components, motion
```

## Customisation
| To change | Edit |
|---|---|
| Email, social links, skills, projects | `data/portfolio.js` |
| Hero and About text | `app/page.js` |
| Question box answers | `components/Prompt.jsx` |
| Skill group descriptions | `components/Skills.jsx` |
| Photo | `public/dev-niranjan.webp` |
| Resume | `public/resume.pdf` |

Project card visuals are drawn illustrations (`components/Mockup.jsx`), not screenshots.

## Search engines
| File | Purpose |
|---|---|
| `data/site.js` | Live address and per-page titles, canonical URLs and share tags |
| `data/schema.js` | Schema.org structured data |
| `app/robots.js`, `app/sitemap.js` | `/robots.txt` and `/sitemap.xml` |
| `app/manifest.js` | Web app manifest and icons |
| `public/og.jpg` | 1200×630 share image |

If you change the domain, update `siteUrl` in `data/site.js`. If you add a page, add it to `app/sitemap.js`.

## Contact form
Without a key, **Send message** opens the visitor's mail app. To receive messages by email:

1. Create a free access key at [web3forms.com](https://web3forms.com).
2. **Local:** paste it into `.env` after `NEXT_PUBLIC_WEB3FORMS_KEY=`, then restart `npm run dev`.
3. **Live site:** in Vercel, open **Settings → Environment Variables**, add `NEXT_PUBLIC_WEB3FORMS_KEY` with the same value, then redeploy.

`.env` is listed in `.gitignore`, so it is never pushed to GitHub. That is why Vercel needs the variable too. `.env.example` shows the format.

## Deployment
1. On [vercel.com](https://vercel.com), choose **Add New → Project** and import [`devNiranjan7/portfolio`](https://github.com/devNiranjan7/portfolio).
2. Keep the detected **Next.js** settings and deploy. The build creates a static export in `out/`.

To deploy your own copy, fork this repository on GitHub and import your fork into Vercel. You can also use the clone from [Getting started](#getting-started), change its `origin` remote to your new repository, and push it; don't run `git init` inside the existing clone.

Vercel automatically deploys pushes to the project's configured production branch.

## Contact
**Dev Niranjan**, B.Tech IT, HBTU Kanpur

[Email](mailto:devniranjan0111@gmail.com) · [GitHub](https://github.com/devNiranjan7) · [LinkedIn](https://www.linkedin.com/in/dev-niranjan-5810a1337)

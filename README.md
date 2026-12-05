# Bim Darmawa — AI, Computer Vision & Data Science Portfolio

Minimalist developer portfolio built for **Bim Darmawa** using a Tactical Emerald angular aesthetic (`#0A0A0A` dark default with persisted Light/Dark mode, `Bebas Neue` + `Outfit` + `JetBrains Mono`) and exported as a static site ready for Cloudflare Pages.

## Stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`

## Highlights

- **Hero Portrait & KPI Strip:** HD portrait frame (`public/bim-photo.png`), role positioning, CV download (`public/Bim_Darmawa_CV.pdf`), and 4-column diagonal-striped proof bar.
- **8 RFC Case Studies:** Filterable project grid (`All`, `Computer Vision`, `Deep Learning & DS`, `Full-Stack & Strategy`) with interactive RFC modals and bespoke inline SVG architecture diagrams (`src/components/ArchitectureDiagram.tsx`).
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Keyboard-navigable launcher for section jumps, Case Studies, clipboard actions, Light/Dark theme toggle, and external links.
- **Experience, Certifications & Stack:** Work & education timeline (Vrimae, Nexter AI 3D LiDAR QC, UKSW Data Science), 6 LinkedIn certifications with full preview modal & verification links (`src/components/CertificateModal.tsx`), leadership cards, 6-category technical stack, and `#connect` CTA.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static Build & Cloudflare Pages Deployment

```bash
npm run build
```

- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Optional environment variable:** `NEXT_PUBLIC_CONTACT_EMAIL` (defaults to `bimdarmawa@gmail.com` in `src/data/portfolio.ts`)

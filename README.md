# VitaRx Pro — Prescription Wellness Demo

A premium pharmaceutical product showcase demo site with modern 3D animations, dark luxury design, and full regulatory compliance disclosures. Built with TanStack Start (React), Tailwind CSS v4, and deployed on Netlify.

> **IMPORTANT:** This is a demonstration-only project. It does not sell, prescribe, or dispense medications. All content is for informational and design demonstration purposes only.

## Key Technologies

- **TanStack Start** — React SSR framework with file-based routing
- **Tailwind CSS v4** — Utility-first CSS via Vite plugin
- **Custom CSS Animations** — 3D CSS transforms for pill rotations, floating effects, particle animations
- **Netlify** — Hosting and deployment

## Features

- Age verification gate (18+) with session storage
- 3D rotating pill animations using CSS `perspective` and `rotateY`
- Floating info cards with parallax-style animations
- Premium dark luxury design — Cormorant Garamond + Jost fonts
- Full medical disclaimers, contraindications, and safety information
- Responsive product catalog and detail pages
- FDA regulatory compliance notices throughout

## Running Locally

```bash
npm install
npm run dev
```

The development server starts at `http://localhost:3000`.

## Project Structure

```
src/
  data/products.ts       — Product catalog (Sildenafil 50/100mg, Tadalafil 20mg)
  routes/
    __root.tsx           — HTML shell with Google Fonts, meta tags
    index.tsx            — Landing page (age gate, hero, products, safety, footer)
    products/$productId.tsx — Product detail page
  styles.css             — Full custom CSS theme with animations
```

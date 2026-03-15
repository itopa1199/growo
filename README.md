# GROWO — Community Growth & Web3 Infrastructure

A Next.js 14 landing page for GROWO, built with TypeScript, Tailwind CSS, and lucide-react.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **Fonts**: Bebas Neue, Space Mono, DM Sans (Google Fonts)
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles, animations, custom cursor
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Home page — assembles all sections
├── components/
│   ├── Cursor.tsx        # Custom animated cursor
│   ├── Navbar.tsx        # Fixed nav with mobile menu
│   ├── Hero.tsx          # Hero section
│   ├── Marquee.tsx       # Scrolling marquee strip
│   ├── Services.tsx      # Services grid (6 cards)
│   ├── Process.tsx       # 4-step process section
│   ├── Stack.tsx         # Tech stack grid
│   ├── CTA.tsx           # Call-to-action section
│   └── Footer.tsx        # Footer with social links
└── lib/
    ├── data.ts           # All content/data (services, stack, links, etc.)
    └── useReveal.ts      # Scroll-triggered reveal hook
```

## Customisation

All page content lives in `src/lib/data.ts` — edit services, stack items,
stats, nav links, and social URLs from one place.

To add the **contact form** (Resend), install:
```bash
npm install resend
```
Then create `src/app/api/contact/route.ts` and a `Contact` component.

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and import the repo on [vercel.com](https://vercel.com).

## Social

- X / Twitter: [@growohq](https://x.com/growohq)

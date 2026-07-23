# Karthik K K - Personal Portfolio

A world-class, premium, and highly animated personal portfolio website built with Next.js 15, React 19, TypeScript, TailwindCSS, and Framer Motion. 

The aesthetic is designed as a hybrid of Apple's clean design, Vercel's dark grid accents, Stripe's fluid layouts, and Linear's keyboard-centric command workflows.

## 🚀 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Animations**: Framer Motion, HTML5 Canvas Particles
- **Icons**: Lucide Icons
- **Interactive**: Canvas Confetti

---

## 📁 Folder Structure

```text
src/
├── app/
│   ├── layout.tsx         # HTML shell, SEO configs, and global layout wrappers
│   ├── page.tsx           # Page structure holding all sections
│   ├── globals.css        # Tailwind directives, animations, and custom scrollbars
│   ├── sitemap.ts         # Dynamic sitemap generator
│   ├── robots.ts          # Search indexing configurations
│   └── api/
│       └── contact/
│           └── route.ts   # Serverless mock API contact response handler
├── components/
│   ├── ui/
│   │   ├── CustomCursor.tsx        # Spring-smoothed glowing trail cursor
│   │   ├── CommandPalette.tsx      # Ctrl+K modal menu for search & navigation
│   │   ├── ParticleBackground.tsx  # Interactive canvas particle network
│   │   ├── InteractiveGrid.tsx     # Mouse-glow spotlight grid overlay
│   │   ├── ScrollProgress.tsx      # Screen progress read depth indicator
│   │   ├── FloatingTech.tsx        # Floating tech bubbles
│   │   └── Card3D.tsx              # 3D interactive tilt container
│   ├── sections/
│   │   ├── Hero.tsx                # Auto-typing roles and editor mockup
│   │   ├── About.tsx               # Bento-grid about biography
│   │   ├── Skills.tsx              # Tab-based skills categorized cards
│   │   ├── Projects.tsx            # Category filters, SVG mockups, Case Study modals
│   │   ├── Experience.tsx          # Left-aligned education & experience timeline
│   │   └── Certifications.tsx     # Premium credential verification badges
│   │   └── Contact.tsx             # Radar locator and validation form
│   └── Layout/
│       ├── Header.tsx              # Floating glass header navigation
│       └── Footer.tsx              # Copyright notice and social links
└── lib/
    └── utils.ts            # Tailwind class merge utilities
```

---

## 🛠️ Installation & Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

3. **Production Build**:
   ```bash
   npm run build
   ```

---

## ☁️ Deploying to Vercel

The portfolio is fully optimized for Vercel out-of-the-box:

1. Push your repository to GitHub.
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Import the project repository.
4. Keep the framework preset as **Next.js**.
5. Click **Deploy**.

# Likhitaa N. J - AI Engineer Portfolio

A multi-route portfolio for Likhitaa N. J, a Computer Science and Engineering student interested in AI, machine learning, and practical software. Each route is designed as a separate environment, from the neural home scene to the interactive skills lab and individual project case studies.

## Stack

- React and TypeScript
- Vite
- Tailwind CSS
- Motion for React
- Three.js, React Three Fiber, and Drei
- Lucide React

## Routes

- `/` - Cinematic home
- `/about` - Personal story, education, and language orbit
- `/skills` - Code typing, neural skill map, terminal boot, and fundamentals experiments
- `/projects` - Interactive project gallery
- `/projects/nyay-ai` - Multilingual legal assistant case study
- `/projects/rti-assistant` - RTI assistant case study
- `/projects/road-safety` - Road safety platform case study
- `/journey` - Education timeline, hackathons, achievements, and certificate
- `/contact` - Contact and social links

## Get started

Requires Node.js 20.19+.

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the static site to `dist/`. Because the app uses browser routes, configure the hosting provider to serve `index.html` for unknown paths so direct links and refreshes work on every route.

## Update portfolio content

- Edit resume-backed content and social/contact links in `src/data/portfolio.ts`.
- Edit project narratives in `src/data/caseStudies.ts`.
- Route-level page components are in `src/pages/`; shared navigation is in `src/layout/SiteLayout.tsx`.
- 3D environments and skill experiments are in `src/components/`.
- Global tokens and responsive layouts are in `src/index.css`, `src/App.css`, and `src/styles/pages.css`.
- Reduced-motion preferences and mobile scene fallbacks are supported.

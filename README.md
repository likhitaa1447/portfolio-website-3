# Likhitaa N. J - AI Engineer Portfolio

A responsive personal portfolio for Likhitaa N. J, a Computer Science and Engineering student interested in AI, machine learning, and practical software.

The site features a custom interactive 3D neural-network hero, selected hackathon and AI projects, technical skills, education, achievements, and contact links.

## Stack

- React and TypeScript
- Vite
- Tailwind CSS
- Motion for React
- Three.js, React Three Fiber, and Drei
- Lucide React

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

Vite writes the deployable static site to `dist/`. Deploy that directory to any static hosting provider that supports Vite builds.

## Update portfolio content

- Edit resume-backed content and social/contact links in `src/data/portfolio.ts`.
- Page sections and responsive navigation are in `src/App.tsx`.
- The lazy-loaded 3D hero is in `src/components/NeuralScene.tsx`.
- Global styles and responsive layouts are in `src/index.css` and `src/App.css`.

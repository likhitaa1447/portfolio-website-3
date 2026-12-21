# Likhitaa N. J - AI Engineer Portfolio

A multi-route portfolio for Likhitaa N. J, a Computer Science and Engineering student interested in AI, machine learning, and practical software. Each route is designed as a separate environment, from the neural home scene to the interactive skills lab and individual project case studies.

Repository: [likhitaa1447/portfolio-website-3](https://github.com/likhitaa1447/portfolio-website-3)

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
- `/projects/iit-ml-project` - Machine-learning project draft, pending verified details
- `/projects/daily-weather-news-email` - Daily weather and news email automation
- `/journey` - Education timeline, hackathons, achievements, and certificate
- `/contact` - Contact and social links

## Themes and visual fallbacks

The navigation theme switcher supports dark and light palettes. The preference is saved as `portfolio-theme` in `localStorage`; a small head script applies it before the app loads to avoid a theme flash. The neural hero uses a responsive SVG network when WebGL is unavailable, on compact screens, or when reduced motion is enabled. Project illustrations are authored as CSS and SVG rather than external image URLs.

## Project information and verification

- The **IIT ML Project** entry is explicitly a draft. The portfolio workspace and checked public project materials did not include enough source details to verify the project. Before treating it as complete, supply the project repository/report, the problem and objective, the specific IIT/course affiliation, dataset and preprocessing, algorithms/models, training and evaluation methodology, actual results and findings, and technology stack. No performance numbers or model claims are displayed.
- The weather automation case study is based on the [weather-news-email source repository](https://github.com/likhitaa1447/weather-news-email). It documents Groq chat completions with browser search, FreeNewsAPI, Gmail SMTP over SSL, and the GitHub Actions workflow.
- **Schedule discrepancy to resolve in the source project:** `.github/workflows/daily_report.yml` configures cron `30 12 * * *` with timezone `Asia/Kolkata`, while the workflow comment and README in that source repository say 11:50 AM IST. This portfolio records the exact workflow value and flags the mismatch; it does not claim successful or timed email deliveries.

## Get started

Requires Node.js 20.19+.

```sh
npm ci
npm run dev
```

The development server is available at `http://localhost:5173` by default.

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the static site to `dist/`. The preview server uses port `4173` by default; if another preview is already running for this project, reuse it or choose another port with `npm run preview -- --port 4174`.

Because the app uses browser routes, configure the hosting provider to serve `index.html` for unknown paths so direct links and refreshes work on every route.

## Update portfolio content

- Edit resume-backed content and social/contact links in `src/data/portfolio.ts`.
- Edit project narratives in `src/data/caseStudies.ts`.
- Route-level page components are in `src/pages/`; shared navigation is in `src/layout/SiteLayout.tsx`.
- 3D environments and skill experiments are in `src/components/`.
- Theme state and shared theme styles are in `src/theme/`.
- Global tokens and responsive layouts are in `src/index.css`, `src/App.css`, and `src/styles/pages.css`.
- Reduced-motion preferences and mobile scene fallbacks are supported.

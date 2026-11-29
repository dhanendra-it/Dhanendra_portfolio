# Portfolio Project Context & Playbook

This file documents how projects are structured in **Dhanendra Choudhary's Portfolio** (`D:\Dhanendra_portfolio`) so any agent working inside another project repo can add that project here in the exact same style and quality.

---

## 1. Portfolio Strategy (Two-Tier Project System)

The portfolio separates projects into two tiers inside `src/components/pages/projectsData.js`:

1. **Flagship Projects ("Big 4") — Deep Case Studies**
   - Displayed at the top of the `projects` array.
   - Rendered on the homepage horizontal scroll inside the pure-CSS `LaptopMockup` with a `Case Study · N Screens` badge and a **View Case Study ↗** link.
   - Clicking the card media, title, or CTA opens the dedicated editorial case study page at `/projects/:slug` (`ProjectDetail.jsx`).
   - Each flagship project includes **4–5 optimized WebP screenshots** (`1280×800`, quality `0.80`, ~20–45 KB each for fast loading), **client details**, **key metrics**, **problem & solution**, **core modules**, and **system architecture**.

2. **Standard Projects — Single-Screenshot Cards**
   - Simple cards in the horizontal scroll with a single screenshot (`screenshot: shot("file.webp")` or legacy `image`).
   - Omit `slug`, `featured`, and `caseStudy` — no detail page is generated.

### Big 4 Roadmap
- [x] **Urban Guruji ERP** (`urban-guruji-erp`) — Completed (5 WebP screenshots + Bhopal institute profile)
- [x] **Bajaj Classes ERP** (`bajaj-classes-erp`) — Completed (5 WebP screenshots + Bhopal institute profile)
- [x] **TRP Project** (`trp-institute-erp`) — Completed (5 WebP screenshots + Balaghat institute profile)
- [ ] **CoachDecks** (`coachdecks`) — Pending

*(Update this checklist when adding one of the Big 4 projects.)*

---

## 2. Architecture & File Map (`D:\Dhanendra_portfolio`)

| File | Purpose |
| --- | --- |
| `src/assets/screenshots/<slug>/01-*.webp` | Raw optimized WebP screenshots for a flagship project (4–5 images). |
| `src/assets/screenshots/<name>.webp` | Single raw screenshot for a standard project. |
| `src/components/pages/projectsData.js` | **Single source of truth** for all projects. Uses `import.meta.glob("../../assets/screenshots/**/*.{png,jpg,jpeg,webp}")` via `shot("<slug>/<file>.webp")`. |
| `src/components/pages/Projects.jsx` | Pinned horizontal scroll (desktop) + stacked cards (mobile). Renders `LaptopMockup`, `Case Study · N Screens` pill, and links to `/projects/:slug`. |
| `src/components/pages/projects.css` | Editorial styling (`--paper: #e9e4da`, `--ink: #121212`, `--accent: #e04a1f`, dark mode support) + pure-CSS `.laptop` mockup. |
| `src/components/pages/ProjectDetail.jsx` | Reusable `/projects/:slug` case study page: hero header, interactive 5-screen gallery with thumbnails + keyboard arrows + fullscreen lightbox, metrics strip, client profile, challenge/solution, core modules, and architecture table. |
| `src/components/pages/projectDetail.css` | Editorial case study layout (full-width uncropped screenshots, responsive grid, dark mode). |
| `src/components/routes/AppRoutes.jsx` | Already registers `<Route path="/projects/:slug" element={<ProjectDetail />} />`. |
| `src/components/pages/Whole.jsx` | Handles smooth scrolling back to `#project` when returning from a case study via `/#project`. |
| `vercel.json` | SPA rewrite (`/(.*) -> /`) so direct refreshes on `/projects/:slug` work in production. |

---

## 3. Step-by-Step Workflow to Add a Flagship Project

When asked to add the current project to Dhanendra's portfolio, follow these steps:

### Step 1 — Research Project & Client Details
1. Inspect the project codebase (routes, pages, features, backend, database, deployment/desktop setup, tech stack).
2. If the project was built for a real client/business/institute, find accurate public details (name, location/address, domain/services) and include them in `caseStudy.client`.
3. **Never overwrite or re-seed the user's database** unless they explicitly ask you to.
4. Confirm which **4–5 pages** best showcase the product (e.g., Dashboard, Core Directory, Detailed Profile/Billing, Automation/Calling, Enquiries/Leads) if the user didn't specify them.

### Step 2 — Capture 4–5 Low-Resolution WebP Screenshots
- **Capture viewport**: `1440×900` (clean 16:10 desktop aspect ratio matching `.laptop__screen`).
- **Output format**: Resize to **`1280×800` WebP** (quality `0.80`) so each file stays around **20–45 KB** and loads instantaneously.
- **Destination**: `D:\Dhanendra_portfolio\src\assets\screenshots\<project-slug>\`
  - Naming convention: `01-dashboard.webp`, `02-....webp`, ..., `05-....webp`.
- **Tips**:
  - If the app uses `HashRouter`, navigate using `/#/route` (or `window.location.hash`).
  - If the app is an Electron app with custom headers or `window.electronAPI`, use Electron's offscreen `BrowserWindow` + preload + `<canvas>.toDataURL("image/webp", 0.80)` to capture and encode directly.
  - **Visually inspect every single captured `.webp` file** before adding it to confirm real data rendered (no loading spinners, no blank screens, no broken API calls hiding tables).

### Step 3 — Add Project Entry in `projectsData.js`
Add the new flagship object to the top group of `projects` in `D:\Dhanendra_portfolio\src\components\pages\projectsData.js` (no code changes needed in `ProjectDetail.jsx`, `Projects.jsx`, or `AppRoutes.jsx` — they are already fully data-driven!):

```js
  {
    slug: "project-slug",
    featured: true,
    title: "Project Title",
    category: "Desktop · Full Stack ERP", // Avoid repeating "Flagship" (badge adds it)
    year: "2026",
    screenshot: shot("project-slug/01-dashboard.webp"),
    description:
      "Concise 1–2 line summary for the homepage horizontal scroll card.",
    tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    // live: "https://...",    // optional
    // github: "https://...",  // optional
    caseStudy: {
      tagline: "1–2 sentence editorial lead shown under the hero title.",
      role: "Solo Full-Stack Engineer",
      platform: "Web / Windows Desktop (Electron)",
      version: "v1.0.0 · 2026",
      status: "Production · Client Deployed",
      client: {
        name: "Client Organization Name",
        location: "Full Address, City, State – PIN",
        domain: "Industry / Programs / Services",
        summary: "2–3 sentence overview of the client and what they do.",
      },
      metrics: [
        { value: "5+", label: "Core Modules" },
        { value: "...", label: "Key Metric 2" },
        { value: "...", label: "Key Metric 3" },
        { value: "...", label: "Key Metric 4" },
      ],
      gallery: [
        {
          src: shot("project-slug/01-dashboard.webp"),
          title: "Screen Title",
          module: "01 · Module Label",
          caption: "What this screen accomplishes and highlights.",
        },
        // ... 4 to 5 total screens
      ],
      challenge: "Real operational problem the client faced before this software.",
      solution: "How the architecture and UX solved it.",
      features: [
        { title: "Feature / Module Name", detail: "Concise technical & functional explanation." },
        // ... 4 to 6 key features
      ],
      architecture: [
        { layer: "Frontend UI", stack: "..." },
        { layer: "Backend API", stack: "..." },
        { layer: "Database", stack: "..." },
        // ... 3 to 5 architecture layers
      ],
    },
  },
```

### Step 4 — Build, Visually Verify & Clean Git
1. Run `npm --prefix D:\Dhanendra_portfolio run build` (using `npm.cmd` on Windows PowerShell) and confirm zero errors and lightweight WebP bundle sizes.
   - **Important**: Never run `npm --prefix D:\Dhanendra_portfolio install` while CWD is another Node project directory (npm may add the CWD as a local `file:` dependency into `package.json`). Always `cd D:\Dhanendra_portfolio` first if installing packages.
2. Verify `/projects/<project-slug>` renders cleanly (no cropped edges, all thumbnails load, client profile & features look balanced).
3. Update the **Big 4 Roadmap** checklist at the top of this file.
4. Check `git -C D:\Dhanendra_portfolio status` — pull/fast-forward `origin/main` first if behind, then stage and commit cleanly on `main` (only push if the user requests it).

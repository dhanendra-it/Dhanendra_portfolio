# Project screenshots

Drop the **raw screenshot** of a project here (png / jpg / webp, any size - 16:10 such as 1600x1000 or 1280x800 WebP looks best).
No mockup, no background removal: the laptop frame is drawn in code (`LaptopMockup` in Projects.jsx).

Subfolders are supported too (e.g. `urban-guruji/01-dashboard-fees.webp`) for multi-screenshot flagship case studies.

Then add the project in `src/components/pages/projectsData.js`:

    {
      title: "My App",
      category: "Full Stack · SaaS",
      year: "2026",
      screenshot: shot("my-app.webp"),  // or shot("urban-guruji/01-dashboard-fees.webp")
      description: "One or two lines.",
      tech: ["React", "Node.js"],
      live: "https://...",              // optional
      github: "https://github.com/...", // optional
    },

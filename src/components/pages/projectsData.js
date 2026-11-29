import Portfolio from "../../assets/mockup/portfolio.webp";
import Nick from "../../assets/mockup/nick.webp";
import Unisarthi from "../../assets/mockup/unisarthi.webp";

// Raw screenshots live in src/assets/screenshots/ (supports subfolders for multi-screen case studies):
//   Single screenshot: screenshot: shot("my-app.webp")
//   Flagship folder:   screenshot: shot("urban-guruji/01-dashboard-fees.webp")
const shots = import.meta.glob("../../assets/screenshots/**/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});
export const shot = (name) => {
  const normalized = name.replace(/^\/+/, "");
  const hit = Object.entries(shots).find(([path]) => path.endsWith(`/${normalized}`));
  if (!hit && import.meta.env.DEV) {
    console.warn(`[projects] screenshot "${name}" not found in src/assets/screenshots/`);
  }
  return hit ? hit[1] : undefined;
};

/**
 * Portfolio Projects Data
 * -----------------------
 * Two tiers are supported automatically:
 *
 * 1) BIG / FLAGSHIP PROJECTS (4–5 WebP screenshots + dedicated /projects/:slug Case Study)
 *    Drop screenshots in src/assets/screenshots/<project-slug>/, set `screenshot: shot("...")`,
 *    and include `slug`, `featured: true`, and `caseStudy: { ... }`.
 *    (Ready for upcoming Big 4 additions: Bajaj Classes ERP, TRP, CoachDecks.)
 *
 * 2) STANDARD PROJECTS (single-page screenshot card in the horizontal scroll)
 *    Drop one screenshot in src/assets/screenshots/, set `screenshot: shot("file.webp")`
 *    (rendered automatically inside the CSS LaptopMockup), and omit `caseStudy`.
 */
export const projects = [
  {
    slug: "urban-guruji-erp",
    featured: true,
    title: "Urban Guruji ERP",
    category: "Desktop · Full Stack ERP",
    year: "2026",
    screenshot: shot("urban-guruji/01-dashboard-fees.webp"),
    description:
      "Production offline-first coaching management ERP built for Urban Guruji Coaching Institute (Bhopal) — handling students, EMI fees, PDC cheques, enquiry pipelines, and Twilio automated voice reminders.",
    tech: [
      "Electron",
      "React 19",
      "Node.js",
      "Express",
      "MySQL",
      "SQLite",
      "Twilio",
      "Tailwind CSS",
    ],
    caseStudy: {
      tagline:
        "An offline-first desktop & LAN coaching institute ERP engineered to centralize admissions, installment billing, PDC cheque tracking, and automated parent outreach.",
      role: "Solo Full-Stack & Desktop Engineer",
      platform: "Windows Desktop (Electron) · Local LAN",
      version: "v1.0.2 · April 2026",
      status: "Production · Client Deployed",
      client: {
        name: "Urban Guruji Coaching Institute",
        location: "Danish Kunj, Kolar Road, Bhopal, Madhya Pradesh – 462042",
        domain: "Academic & Competitive Exam Coaching (Classes 6th–12th, IIT-JEE & NEET)",
        summary:
          "Urban Guruji is a Bhopal-based coaching institute on Kolar Road offering academic tuition for classes 6th to 12th across CBSE, MP Board, and ICSE/ISC alongside foundation and entrance coaching for IIT-JEE (Main & Advanced) and NEET through both offline classrooms and interactive online sessions.",
      },
      metrics: [
        { value: "5+", label: "Core ERP Modules" },
        { value: "Offline-First", label: "MySQL ↔ SQLite Sync" },
        { value: "Auto-Call", label: "Twilio Voice & WhatsApp" },
        { value: "LAN Ready", label: "Multi-Device Access" },
      ],
      gallery: [
        {
          src: shot("urban-guruji/01-dashboard-fees.webp"),
          title: "Fee Records Dashboard",
          module: "01 · Dashboard & Dues",
          caption:
            "Central workspace giving staff instant visibility into student fee balances, class-wise filter chips, live search, real-time online/sync status, and quick actions for admissions and enquiries.",
        },
        {
          src: shot("urban-guruji/02-students-directory.webp"),
          title: "Students Directory",
          module: "02 · Student Records",
          caption:
            "Searchable directory of active and inactive students with class, stream (PCM/PCB/Commerce), target exam (JEE/NEET/Foundation), parent contacts, van facility, kit, and module tracking.",
        },
        {
          src: shot("urban-guruji/03-student-fees-profile.webp"),
          title: "Student Fees, Installments & PDC",
          module: "03 · Billing & Cheques",
          caption:
            "Granular per-student billing profile with paid progress bar, EMI installment schedules, overdue highlights, Post-Dated Cheque (PDC) records, and one-click PDF fee receipt generation.",
        },
        {
          src: shot("urban-guruji/04-calling-feature.webp"),
          title: "Automated Calling & WhatsApp Logs",
          module: "04 · Twilio Automation",
          caption:
            "Integrated Twilio call-tracking console monitoring automated installment and PDC reminder calls (answered, busy, no-answer, call duration) alongside scheduled WhatsApp birthday wishes.",
        },
        {
          src: shot("urban-guruji/05-enquiry-management.webp"),
          title: "Enquiry & Conversion Pipeline",
          module: "05 · Admissions CRM",
          caption:
            "End-to-end enquiry tracker categorizing leads across New, Demo, and Converted stages with lead source analytics, follow-up alerts, one-click admission conversion, and Excel (.xlsx) export.",
        },
      ],
      challenge:
        "Growing coaching institutes typically juggle paper registers, disconnected spreadsheets, and manual reminder calls. Missed follow-ups hurt admissions, tracking partial EMI installments and Post-Dated Cheques (PDCs) causes reconciliation errors, and intermittent internet at reception desks stalls cloud-only web apps.",
      solution:
        "I architected a packaged Electron desktop application backed by a local Node.js/Express + MySQL server with an embedded Better-SQLite3 replica. Staff operate at native desktop speed even if the server goes offline, multiple reception PCs connect over local Wi-Fi/LAN, and automated cron jobs handle reminders, WhatsApp wishes, and weekly database backups.",
      features: [
        {
          title: "Installment Billing & PDC Tracking",
          detail:
            "Supports full-payment and custom EMI schedules, partial payments, overdue alerts, Post-Dated Cheque (PDC) number/date tracking, and branded PDF receipt generation via PDFKit.",
        },
        {
          title: "Twilio Automated Calling & WhatsApp",
          detail:
            "Places automated voice reminder calls for due installments and PDCs with live status/duration tracking, plus daily 9:00 AM IST cron-scheduled WhatsApp birthday wishes.",
        },
        {
          title: "Offline-First Sync & LAN Multi-Client",
          detail:
            "Automatically mirrors MySQL tables into a local SQLite store every 2 minutes so staff can view student, fee, and enquiry records without downtime while supporting server/client LAN modes.",
        },
        {
          title: "Enquiry-to-Student CRM & School Leads",
          detail:
            "Captures walk-in, referral, and social enquiries, tracks demo classes and follow-up dates, converts enquiries directly into admitted students, and exports filtered datasets to Excel.",
        },
        {
          title: "Security, Lock Screen & Weekly Backups",
          detail:
            "Enforces custom desktop-client API authentication headers, built-in 4-digit PIN lock screen via Electron Store, and automated Sunday night SQL database backups.",
        },
      ],
      architecture: [
        { layer: "Desktop Shell", stack: "Electron.js, IPC Bridge, Electron-Builder (NSIS Windows Installer)" },
        { layer: "Frontend UI", stack: "React 19, Vite, Tailwind CSS v4, React Router, Lucide Icons, XLSX" },
        { layer: "Backend API", stack: "Node.js, Express, REST APIs, Node-Cron, PDFKit" },
        { layer: "Data & Sync", stack: "MySQL (Central Server) + Better-SQLite3 (Local Offline Cache)" },
        { layer: "Communications", stack: "Twilio Programmable Voice & WhatsApp Messaging API" },
      ],
    },
  },
  {
    title: "Portfolio",
    category: "Personal · Web",
    year: "2026",
    image: Portfolio,
    description:
      "Personal portfolio website showcasing my projects, skills and experience.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/dhanendra-it/Dhanendra_portfolio",
  },
  {
    title: "Nick Makeover's",
    category: "Client · Website",
    year: "2026",
    image: Nick,
    description: "Modern salon website with a clean UI and responsive design.",
    tech: ["React", "Tailwind", "JavaScript"],
  },
  {
    title: "Unisarthi",
    category: "Full Stack · Platform",
    image: Unisarthi,
    description:
      "Student-focused platform built using PHP and frontend technologies.",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((p) => p.slug === slug);

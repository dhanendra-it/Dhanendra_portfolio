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
    slug: "bajaj-classes-erp",
    featured: true,
    title: "Bajaj Classes ERP",
    category: "Desktop · Full Stack ERP",
    year: "2026",
    screenshot: shot("bajaj-classes/01-dashboard.webp"),
    description:
      "Multi-session desktop & LAN institute ERP built for Bajaj Classes (Bhopal) — managing courses, batch capacity & toppers, GST/non-GST installment receipts, faculty payroll, offline-cached attendance, and admissions CRM.",
    tech: [
      "Electron",
      "React 19",
      "Node.js",
      "Express",
      "MySQL",
      "IndexedDB",
      "Tailwind CSS",
      "Recharts",
      "PDFKit",
    ],
    caseStudy: {
      tagline:
        "A multi-session Windows desktop and LAN coaching ERP engineered for Madhav Bajaj Classes Pvt. Ltd. — unifying academic session isolation, dual GST/standard PDF billing, faculty payroll, and admissions follow-ups.",
      role: "Solo Full-Stack & Desktop Engineer",
      platform: "Windows Desktop (Electron) · Local LAN & Mobile APK",
      version: "v1.0.0 · March 2026",
      status: "Production · Client Deployed",
      client: {
        name: "Bajaj Classes (Madhav Bajaj Classes Pvt. Ltd.)",
        location: "126, Doorsanchar Colony, near Savoy Complex, Gulmohar Colony, Bhopal, Madhya Pradesh – 462039",
        domain: "Mathematics & Science Coaching (Classes 9th–12th, IIT-JEE Mains & Advanced, NTSE & Olympiads)",
        summary:
          "Established in 2009 by Mr. Madhav Bajaj in Bhopal's Gulmohar Colony, Bajaj Classes is a premier coaching institute offering structured multi-year programs — Neev (Class 9th), Nirmaan (Class 10th), Dhyey (Class 11th), and Gantavya (Class 12th) — focused on small batch mentoring, board excellence, and IIT-JEE preparation.",
      },
      metrics: [
        { value: "10+", label: "Core ERP Modules" },
        { value: "Multi-Session", label: "Academic Year Isolation" },
        { value: "GST & Std", label: "Dual PDF Invoicing" },
        { value: "LAN + APK", label: "Desktop & Mobile Ready" },
      ],
      gallery: [
        {
          src: shot("bajaj-classes/01-dashboard.webp"),
          title: "Executive Analytics Dashboard",
          module: "01 · Overview & Toppers",
          caption:
            "Session-scoped command center featuring live student, batch, course, subject, and faculty KPIs, a Recharts batch capacity utilization chart, automated batch topper cards, attendance overview, built-in calculator, and Admin/Staff mode toggle.",
        },
        {
          src: shot("bajaj-classes/02-students-directory.webp"),
          title: "Multi-Batch Students Directory",
          module: "02 · Student Records",
          caption:
            "Searchable student roster linking admissions to multi-year programs (Neev, Nirmaan, Dhyey, Gantavya), batch filters, phone lookup, course promotion workflows, PDF student profiles, and one-click Excel (.xlsx) exports.",
        },
        {
          src: shot("bajaj-classes/03-student-fees-profile.webp"),
          title: "Student Fees, Installments & GST Receipts",
          module: "03 · Billing & Invoicing",
          caption:
            "Per-student fee ledger showing total, paid, and remaining balances, customizable installment plans, payment history with receipt tracking, and instant PDFKit generation for both standard (Bajaj Classes) and GST (Madhav Bajaj Classes Pvt. Ltd.) invoices.",
        },
        {
          src: shot("bajaj-classes/04-faculty-payroll.webp"),
          title: "Faculty Management & Salary Payroll",
          module: "04 · Faculty & Payroll",
          caption:
            "Dedicated educator workspace tracking employee IDs, assigned subjects and batches, monthly faculty attendance, direct salary disbursement, and downloadable PDF payment slips protected behind Admin PIN mode.",
        },
        {
          src: shot("bajaj-classes/05-leads-crm.webp"),
          title: "Admissions Enquiries & Follow-Up CRM",
          module: "05 · Leads & Follow-Ups",
          caption:
            "Centralized enquiry pipeline tracking walk-in, referral, WhatsApp, call, and website leads across New, Contacted, Follow-up, Interested, and Converted stages with highlighted due follow-ups, call notes, and Excel export.",
        },
      ],
      challenge:
        "Running multi-year IIT-JEE and board foundation batches across academic sessions creates heavy administrative overhead — promoting students between sessions, separating taxable GST receipts from standard fee vouchers, tracking faculty batch allocations and salaries, and preventing attendance disruption whenever local Wi-Fi drops.",
      solution:
        "I engineered a server/client Electron desktop ERP powered by a bundled Node.js/Express + MySQL backend with automatic academic-session middleware. Staff switch between sessions like 2026–2027 and 2027–2028 seamlessly, reception counters access the system over LAN with HMAC cookie auth while a dedicated port serves the companion mobile attendance APK, and IndexedDB caches batches and students for resilient attendance entry.",
      features: [
        {
          title: "Multi-Session Architecture & Course Promotion",
          detail:
            "Isolates batches, enrollments, fees, attendance, and test results per academic session via Express session middleware, with a built-in course promotion workflow to transition students cleanly into the next academic year.",
        },
        {
          title: "Dual GST & Standard PDF Fee Invoicing",
          detail:
            "Configurable GST rate settings let reception generate either standard Bajaj Classes receipts or itemized GST invoices under Madhav Bajaj Classes Pvt. Ltd. via PDFKit, alongside total-fees and remaining-dues reports.",
        },
        {
          title: "Faculty Attendance, Batch Mapping & Salary Slips",
          detail:
            "Maps senior educators to subjects and active batches, records batch-wise faculty attendance, logs salary payouts, and prints formatted PDF salary slips — all gated behind an Electron-Store 4-digit Admin PIN.",
        },
        {
          title: "Offline-Cached Attendance & Companion APK Port",
          detail:
            "Caches batches and student rosters locally in IndexedDB (idb) so daily attendance and lecture topics stay responsive even during server hiccups, while exposing a dedicated HTTP port (5001) for the institute's Android attendance APK.",
        },
        {
          title: "Test Analytics, Toppers & Enquiries CRM",
          detail:
            "Tracks batch-wise tests, ranks batch toppers on the dashboard, generates individual performance reports and marksheets, and manages admissions leads with follow-up timelines and Excel (.xlsx) exports.",
        },
      ],
      architecture: [
        { layer: "Desktop Shell", stack: "Electron.js, Context-Isolated IPC Bridge, Electron-Store (Admin PIN), NSIS Installer" },
        { layer: "Frontend UI", stack: "React 19, Vite, Tailwind CSS v4, React Router (HashRouter), Recharts, Heroicons, XLSX" },
        { layer: "Offline Resilience", stack: "IndexedDB (idb) Client Cache for Batches & Attendance + Live Server Health Ping" },
        { layer: "Backend API", stack: "Node.js, Express, Session Middleware, Dual LAN (5000) & Mobile APK (5001) Ports, PDFKit" },
        { layer: "Database & Auth", stack: "MySQL 8 (24-Table Multi-Session Relational Schema) + HMAC-SHA256 LAN Browser Auth" },
      ],
    },
  },
  {
    slug: "trp-institute-erp",
    featured: true,
    title: "T.R.P. Institute ERP",
    category: "Desktop · Full Stack ERP",
    year: "2026",
    screenshot: shot("trp-institute/01-dashboard.webp"),
    description:
      "Offline-first Windows desktop ERP built for T.R.P. Institute of Education (Balaghat) — managing multi-batch students, installment billing, printable receipts & marksheets, attendance, faculty payroll, and hardware-locked licensing.",
    tech: [
      "Electron",
      "React 19",
      "Node.js",
      "Express",
      "SQLite",
      "Tailwind CSS",
      "Recharts",
      "PDFKit",
    ],
    caseStudy: {
      tagline:
        "A self-contained Windows desktop ERP engineered for offline coaching institute operations — unifying multi-batch admissions, fee receipts, exam analytics, faculty payroll, and SHA-256 machine-ID licensing.",
      role: "Solo Full-Stack & Desktop Engineer",
      platform: "Windows Desktop (Electron NSIS Installer)",
      version: "v1.0.0 · 2026",
      status: "Production · Client Deployed",
      client: {
        name: "T.R.P. Institute of Education",
        location: "Saraswati Nagar / Chitragupt Nagar, Balaghat, Madhya Pradesh – 481001",
        domain: "Academic Coaching & Board Exam Preparation (Classes 10th–12th, Physics, Chemistry & Mathematics)",
        summary:
          "T.R.P. Institute of Education is a Balaghat-based coaching institute providing structured classroom coaching for Classes 10th to 12th across Physics, Chemistry, Mathematics, and Science, supported by regular unit tests, doubt-clearing sessions, and board exam preparation.",
      },
      metrics: [
        { value: "8+", label: "Core ERP Modules" },
        { value: "100% Offline", label: "Embedded SQLite (WAL)" },
        { value: "SHA-256 Lock", label: "Machine-ID Licensing" },
        { value: "Auto-Backup", label: "Daily 2:00 AM Snapshots" },
      ],
      gallery: [
        {
          src: shot("trp-institute/01-dashboard.webp"),
          title: "Institute Analytics Dashboard",
          module: "01 · Overview & KPIs",
          caption:
            "Executive overview displaying active student count, batch totals, cumulative fee collection, daily attendance headcount, Recharts monthly revenue bars, enrollment growth curve, and recent admissions.",
        },
        {
          src: shot("trp-institute/02-students-directory.webp"),
          title: "Multi-Batch Students Directory",
          module: "02 · Student Records",
          caption:
            "Searchable student directory supporting multi-batch enrollment pills, live filtering by name, mobile number, or batch, active/inactive status management, and detailed student profiles.",
        },
        {
          src: shot("trp-institute/03-fees-billing.webp"),
          title: "Fee Installments & Receipt Billing",
          module: "03 · Billing & Receipts",
          caption:
            "Per-student billing workspace tracking total, paid, and remaining balances with installment scheduling, payment history logs, batch-wise remaining dues reports, and printable institute fee receipts.",
        },
        {
          src: shot("trp-institute/04-marks-performance.webp"),
          title: "Exam Marks & Performance Report",
          module: "04 · Academics & Tests",
          caption:
            "Batch-wise test entry and performance leaderboard displaying subject scores, test names, obtained vs. maximum marks, and automatically calculated percentages with batch and test filters.",
        },
        {
          src: shot("trp-institute/05-student-reports.webp"),
          title: "Student Progress & Printable Marksheet",
          module: "05 · Analytics & Marksheets",
          caption:
            "Individual academic report card visualizing test-over-test marks growth via Recharts, monthly score breakdowns, fee history, and one-click printable T.R.P. Institute student marksheets.",
        },
      ],
      challenge:
        "Regional coaching institutes often rely on handwritten attendance registers, carbon-copy receipt books, and scattered Excel sheets for test scores and teacher salaries. Without reliable high-speed internet or dedicated IT staff, cloud SaaS tools create friction, while distributing unguarded desktop builds risks unauthorized copying across machines.",
      solution:
        "I built a single-installer Electron desktop application running a bundled Express REST API over an embedded Better-SQLite3 (WAL mode) database stored in the local user-data directory. It operates completely offline with zero server setup, enforces SHA-256 machine-ID license activation before unlocking the workspace, and schedules automated 2:00 AM database backups via Node-Cron.",
      features: [
        {
          title: "Multi-Batch Student & Batch Management",
          detail:
            "Normalized student-batch junction architecture allowing students to enroll in multiple subject batches simultaneously, with printable batch student rosters and quick batch-level filtering.",
        },
        {
          title: "Installment Fee Ledger & Printable Receipts",
          detail:
            "Tracks total, paid, and remaining fees per student alongside next installment amounts and due dates, generates numbered receipts with amount-in-words formatting, and compiles printable batch-wise remaining fee sheets.",
        },
        {
          title: "Exam Marks, Growth Charts & Marksheets",
          detail:
            "Records batch-wide unit tests, mid-terms, and pre-board mocks, computes student percentages and averages, renders Recharts score progression curves, and prints branded student marksheets.",
        },
        {
          title: "Student & Faculty Attendance + Payroll",
          detail:
            "Fast one-tap daily attendance marking with absent-student printouts and PDFKit attendance calendars, paired with a dedicated teacher module covering faculty profiles, monthly attendance summaries, and salary payout tracking.",
        },
        {
          title: "Hardware-Locked Licensing & Daily Backups",
          detail:
            "Binds each desktop installation to the host computer's machine ID via SHA-256 key verification stored in Electron Store, while an automated Node-Cron job creates daily 2:00 AM SQLite backup snapshots.",
        },
      ],
      architecture: [
        { layer: "Desktop Shell", stack: "Electron.js, Context-Isolated IPC Bridge, Electron-Builder (NSIS Installer)" },
        { layer: "Frontend UI", stack: "React 19, Vite, Tailwind CSS v4, React Router (HashRouter), Recharts, Lucide Icons" },
        { layer: "Backend API", stack: "Embedded Node.js, Express 5, Modular REST Controllers, PDFKit, Node-Cron" },
        { layer: "Database", stack: "Better-SQLite3 (WAL Mode, Foreign Keys Enforced, Multi-Batch Relational Schema)" },
        { layer: "Licensing & Storage", stack: "Node-Machine-ID + SHA-256 Activation Gate, Electron-Store" },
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

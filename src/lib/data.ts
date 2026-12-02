// Everything shown on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Smit Rathod",
  firstName: "Smit",
  role: "Frontend Engineer",
  location: "Gandhinagar, Gujarat, India",
  timezone: "IST (UTC+5:30)",
  email: "rathodsmit2177@gmail.com",
  phone: "+91 98248 19575",
  phoneHref: "tel:+919824819575",
  linkedin: "https://www.linkedin.com/in/smitrathod",
  github: "https://github.com/rathodsmit2177",
  resume: "/smit-rathod-resume.pdf",
  available: true,
};

export const stats = [
  { value: "2+", label: "Years building for the web" },
  { value: "8+", label: "Projects shipped" },
  { value: "BCA", label: "Graduate, MKBU 2025" },
  { value: "100%", label: "Responsive, mobile-first" },
];

export const rotatingWords = [
  "admin panels",
  "e-commerce stores",
  "real-estate platforms",
  "AI-powered tools",
  "fast interfaces",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Housivity",
    role: "Software Developer (Frontend)",
    period: "Nov 2024 — Present",
    location: "Gandhinagar, Gujarat",
    type: "Full-time",
    current: true,
    summary:
      "Building features for Housivity, a large-scale real-estate platform, across the buyer-facing website and the internal admin panel.",
    points: [
      "Built and own the Reported Property module in the admin panel, streamlining how property issues and raised queries are tracked and resolved.",
      "Integrated REST APIs to show a live user count on the login page banner, with shimmer loading for smoother real-time feedback.",
      "Added shimmer loading states to the Sitemap route and integrated reported-property listings into the user profile module.",
      "Designed and developed multiple utility tools for the Utilities section using React Hooks.",
      "Built the buyer-side Contact Us form with validation and reliable data handling.",
      "Created scalable, responsive UI components with Tailwind CSS that work across mobile, tablet and desktop.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Zustand",
      "Tailwind CSS",
      "Radix UI",
      "REST APIs",
    ],
  },
  {
    company: "IT Hub Software",
    role: "Web Developer Intern",
    period: "Jun 2024 — Oct 2024",
    location: "Bhavnagar, Gujarat",
    type: "Internship",
    summary:
      "My first professional role: hands-on frontend work focused on responsive design, UI interactivity and clean code.",
    points: [
      "Built responsive, interactive web pages using HTML, CSS and JavaScript.",
      "Designed layouts that adapt across many screen sizes and devices.",
      "Implemented DOM manipulation features with vanilla JavaScript.",
      "Collaborated with the team to improve UI components and usability, writing semantic, reusable code.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];

export const education = {
  degree: "Bachelor of Computer Application (BCA)",
  school: "Maharaja Krishnakumarsinhji Bhavnagar University (MKBU)",
  period: "Jun 2022 — May 2025",
  location: "Bhavnagar, Gujarat",
  score: "70%",
  description:
    "Three-year degree covering programming fundamentals, data structures, databases, web technologies and software engineering. During my final year I started my internship and moved straight into a full-time frontend role.",
  focus: [
    "Programming in C & C++",
    "Data Structures",
    "DBMS & SQL",
    "Web Technologies",
    "Software Engineering",
    "Object-Oriented Programming",
  ],
};

export type ProjectCategory = "Product" | "Client" | "AI" | "Personal";

export type Project = {
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  highlights: string[];
  stack: string[];
  accent: string;
  visual: "dashboard" | "shop" | "paper" | "site";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Housivity Platform",
    tagline: "Real-estate portal & admin panel",
    description:
      "Features across a large-scale property platform: a moderation module for reported listings, live data on the login screen, utility tools and polished loading states.",
    category: "Product",
    year: "2024 — now",
    highlights: [
      "Reported Property module for admins",
      "Live user count with shimmer loading",
      "Utilities section tools built with React Hooks",
    ],
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind", "Recharts"],
    accent: "#D4FF3F",
    visual: "dashboard",
    featured: true,
  },
  {
    title: "Question Paper Generator",
    tagline: "AI exam papers from textbooks",
    description:
      "Teachers pick a standard, subject, chapters and pattern and get a full exam paper generated with Claude. Every question cites its textbook chapter and page, and past board papers guide topic weight and style.",
    category: "AI",
    year: "2026",
    highlights: [
      "Three apps: teacher UI, admin panel, API",
      "Questions cite chapter & page from the textbook",
      "Admin uploads books, reviews questions",
    ],
    stack: ["Next.js 16", "Node.js", "Express", "TypeScript", "Claude API"],
    accent: "#A78BFA",
    visual: "paper",
    featured: true,
  },
  {
    title: "Astha Floré",
    tagline: "Handmade flowers e-commerce store",
    description:
      "An online shop for handmade pipe-cleaner flowers and bouquets, with a full admin panel to manage products, photos, categories, inquiries and site content.",
    category: "Client",
    year: "2026",
    highlights: [
      "Category filters, galleries, Order on WhatsApp",
      "Admin with photo upload, reorder & cover pick",
      "Inquiry pipeline: New → Contacted → Closed",
    ],
    stack: ["Next.js 16", "Tailwind 4", "Postgres (Neon)", "Vercel Blob"],
    accent: "#FF8FB1",
    visual: "shop",
    featured: true,
  },
  {
    title: "Promoter Partner Admin",
    tagline: "Partner management dashboard",
    description:
      "Admin panel for a promoter partner programme: data-heavy screens, charts and validated forms, built on the same architecture and conventions as the Housivity admin panel.",
    category: "Product",
    year: "2026",
    highlights: [
      "Dashboards and charts with Recharts",
      "Typed forms with React Hook Form + Valibot",
      "Global state with Zustand",
    ],
    stack: ["Next.js 16", "TypeScript", "Zustand", "Radix UI", "Biome"],
    accent: "#5EEAD4",
    visual: "dashboard",
    featured: true,
  },
  {
    title: "Rathod Hospital",
    tagline: "Hospital website & appointments",
    description:
      "Website for a doctor's hospital: services, fees, OPD timings, FAQ and an online booking form for in-clinic or video visits that hands off to WhatsApp.",
    category: "Client",
    year: "2026",
    highlights: [
      "Mobile bottom bar: Call · WhatsApp · Book",
      "Appointment form with WhatsApp hand-off",
    ],
    stack: ["Next.js 16", "React 19", "Tailwind 4"],
    accent: "#60A5FA",
    visual: "site",
  },
  {
    title: "Earth Biomass Pellet",
    tagline: "B2B supplier website",
    description:
      "Sales site for biomass pellets aimed at retailers, wholesalers and industrial buyers, with an inquiry admin featuring search, status, notes and CSV export.",
    category: "Client",
    year: "2026",
    highlights: [
      "Product specs & comparison tables",
      "Inquiry admin with CSV export",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind 4"],
    accent: "#FBBF24",
    visual: "site",
  },
  {
    title: "Car Rent",
    tagline: "Car rental frontend",
    description:
      "A car rental web app frontend with reusable layouts and components, talking to a backend API through Axios.",
    category: "Personal",
    year: "2026",
    highlights: ["Component-driven layouts", "API integration with Axios"],
    stack: ["React", "Vite", "TypeScript", "Tailwind"],
    accent: "#F87171",
    visual: "shop",
  },
  {
    title: "E-Commerce Website",
    tagline: "Shop with cart & checkout",
    description:
      "A fully responsive store with product listings, cart and checkout pages, dynamic filtering and search, and a cart that persists across sessions.",
    category: "Personal",
    year: "2024",
    highlights: ["Cart saved in localStorage", "Live product filter & search"],
    stack: ["JavaScript", "React"],
    accent: "#34D399",
    visual: "shop",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks & Libraries",
    icon: "layers",
    items: ["React.js", "Next.js (App Router)", "React Hook Form", "Recharts"],
  },
  {
    title: "State Management",
    icon: "state",
    items: ["Redux", "Zustand", "React Context", "React Hooks"],
  },
  {
    title: "Styling & UI",
    icon: "brush",
    items: [
      "Tailwind CSS",
      "Radix UI",
      "Responsive Design",
      "Shimmer / Skeleton UI",
    ],
  },
  {
    title: "Core Concepts",
    icon: "spark",
    items: [
      "API Integration",
      "Authentication",
      "Routing",
      "Performance Optimization",
    ],
  },
  {
    title: "Tools",
    icon: "tool",
    items: ["Git & GitLab", "Vercel", "Biome / ESLint", "Postgres (Neon)"],
  },
] as const;

export const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Zustand",
  "Redux",
  "Radix UI",
  "Recharts",
  "REST APIs",
  "Node.js",
  "Vercel",
  "Git",
];

export const values = [
  {
    title: "Pixel-careful UI",
    body: "Layouts that hold up from a 320px phone to a wide desktop, with consistent spacing and type.",
  },
  {
    title: "Feels fast",
    body: "Skeleton and shimmer states, lean bundles and no layout jumps, so users are never left guessing.",
  },
  {
    title: "Real product work",
    body: "Shipping features to a live platform every week: admin tools, forms, dashboards and data-heavy screens.",
  },
];

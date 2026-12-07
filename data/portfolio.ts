export type SkillCategoryId =
  | "core"
  | "frontend"
  | "backend"
  | "database"
  | "tools";

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  /** Short descriptor shown on hover or sub-label */
  detail: string;
  /** Key mapped to an icon in components/Skills.tsx */
  iconKey: string;
  /** True when explicitly listed on Annepu Akhila's resume */
  fromResume?: boolean;
  /**
   * Toggle to `false` to hide any technology you do not want displayed.
   * Only show technologies you actually know.
   */
  enabled: boolean;
}

export interface AchievementStat {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  isPlaceholder?: boolean;
}

export type ProjectCategory =
  | "All"
  | "Full Stack"
  | "Frontend"
  | "Backend & Systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  score: string;
  highlights?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  isPlaceholder?: boolean;
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    monogram: string;
    role: string;
    typingRoles: string[];
    heroDescription: string;
    resumeObjective: string;
    location: string;
    email: string;
    phone: string;
    availability: string;
    isAvailable: boolean;
    profileImage: string;
    resumeUrl: string;
    social: {
      github: string;
      linkedin: string;
      email: string;
      website?: string;
    };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    focusAreas: {
      title: string;
      description: string;
    }[];
    traits: string[];
    languagesKnown: string[];
    stats: AchievementStat[];
  };
  skillCategories: {
    id: SkillCategoryId;
    label: string;
    subtitle: string;
  }[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  coCurricular: {
    title: string;
    organization: string;
    description: string;
  }[];
  projects: ProjectItem[];
  educationSection: {
    enabled: boolean;
    education: EducationItem[];
    certifications: CertificationItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    responseTime: string;
  };
  footer: {
    tagline: string;
  };
}

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ---------------------------------------------------------------------------
 * Update any field in this single file (personal info, stats, skills,
 * experience, projects, education, social links, resume path) without
 * modifying any React components.
 *
 * Fields pre-filled from Annepu Akhila's resume are paired with clearly marked
 * editable placeholders where professional history or external links are yet
 * to be supplied.
 */
export const portfolioData: PortfolioData = {
  personal: {
    // From resume: ANNEPU AKHILA
    name: "Annepu Akhila",
    firstName: "Akhila",
    monogram: "AA",
    role: "Full Stack Developer",
    typingRoles: [
      "Full Stack Developer",
      "AI & ML Engineering Graduate",
      "Next.js & TypeScript Builder",
      "REST API & Database Architect",
    ],
    heroDescription:
      "I'm a Full Stack Developer with 3 years of experience building scalable, responsive, and user-friendly web applications. I enjoy turning complex problems into simple, elegant solutions.",
    // Exact Career Objective from resume
    resumeObjective:
      "To be a key player and attain a challenging position in your company where I can rise to my highest potential in terms of creativity, dedication & motivation, thereby achieving team goals on a global level.",
    // From resume: Srikakulam, India
    location: "Srikakulam, India",
    // From resume: akhilaannepu31@gmail.com
    email: "akhilaannepu31@gmail.com",
    // From resume: +91 7842322369
    phone: "+91 7842322369",
    availability: "Available for new opportunities",
    isAvailable: true,
    // Replace with your portrait photo in public/images/
    profileImage: "/images/profile-avatar.svg",
    // Replace public/resume.pdf with your final PDF resume at any time
    resumeUrl: "/resume.pdf",
    social: {
      // PLACEHOLDER: Update with your real GitHub & LinkedIn profile URLs
      github: "https://github.com/your-github-username",
      linkedin: "https://www.linkedin.com/in/your-linkedin-profile",
      email: "mailto:akhilaannepu31@gmail.com",
      website: "https://your-portfolio.vercel.app",
    },
  },

  seo: {
    title: "Annepu Akhila | Full Stack Developer & AI/ML Graduate",
    description:
      "Portfolio of Annepu Akhila — Full Stack Developer crafting scalable web applications with Next.js, TypeScript, Node.js, Python, and modern cloud databases.",
    keywords: [
      "Annepu Akhila",
      "Full Stack Developer",
      "Next.js Developer",
      "TypeScript",
      "React.js",
      "Node.js",
      "Python",
      "Java",
      "AI and ML",
      "Web Developer Portfolio",
    ],
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  },

  about: {
    headline:
      "Bridging clean user interfaces, reliable backend architecture, and disciplined engineering.",
    paragraphs: [
      "Hello! I'm Annepu Akhila from Srikakulam, India — a B.Tech graduate in Artificial Intelligence and Machine Learning (Sri Venkateswara College of Engineering and Technology, 2022–2026) with a strong programming foundation in Python, C, and Java, focused on modern Full Stack Web Development.",
      "Across 3 years of building end-to-end applications (customize this summary to match your exact timeline), I focus on writing maintainable frontend interfaces with React and Next.js alongside resilient REST APIs, authentication flows, and relational or document databases.",
      "Known for being a quick learner, self-motivated, and adaptable in collaborative environments, I enjoy debugging performance bottlenecks, structuring clean schemas, and turning complex requirements into responsive, accessible software.",
    ],
    focusAreas: [
      {
        title: "Frontend Craft & Responsiveness",
        description:
          "Building accessible, responsive interfaces with React, Next.js, TypeScript, and Tailwind CSS that feel fast on every viewport.",
      },
      {
        title: "REST APIs & Secure Auth",
        description:
          "Designing clean API contracts, server-side validation with Zod, and stateless JWT/session authentication flows.",
      },
      {
        title: "Database Design & Integration",
        description:
          "Structuring normalized relational schemas (PostgreSQL, MySQL) and document models (MongoDB, Firebase) with efficient queries.",
      },
      {
        title: "Debugging, Performance & Teamwork",
        description:
          "Profiling runtime bottlenecks, resolving edge-case bugs, and collaborating smoothly across product and engineering teams.",
      },
    ],
    // From resume: Personality Traits
    traits: ["Quick Learner", "Self-Motivated", "Flexible with Any Environment"],
    // From resume: Languages Known
    languagesKnown: ["English", "Telugu"],
    // All numbers and labels are directly editable
    stats: [
      {
        value: 3,
        suffix: "+",
        label: "Years Experience",
        sublabel: "Full-stack & software engineering (editable)",
        isPlaceholder: true,
      },
      {
        value: 12,
        suffix: "+",
        label: "Projects Completed",
        sublabel: "Web apps, APIs & academic builds (editable)",
        isPlaceholder: true,
      },
      {
        value: 20,
        suffix: "+",
        label: "Technologies",
        sublabel: "Frontend, backend, databases & tools",
      },
      {
        value: 6,
        suffix: "+",
        label: "Happy Clients",
        sublabel: "Freelance & collaborative deliveries (editable)",
        isPlaceholder: true,
      },
    ],
  },

  skillCategories: [
    {
      id: "core",
      label: "Core Languages & Tools (Resume)",
      subtitle: "Verified foundational programming & productivity skills from resume",
    },
    {
      id: "frontend",
      label: "Frontend",
      subtitle: "Modern UI frameworks, responsive styling & type-safe interfaces",
    },
    {
      id: "backend",
      label: "Backend",
      subtitle: "Server-side runtimes, RESTful services & secure authentication",
    },
    {
      id: "database",
      label: "Database",
      subtitle: "Relational, NoSQL & cloud-hosted data persistence layers",
    },
    {
      id: "tools",
      label: "Tools & Platforms",
      subtitle: "Version control, API testing, containers & cloud deployment",
    },
  ],

  /**
   * Toggle `enabled: false` on any item you do not personally use
   * so only technologies you actually know appear on the live site.
   */
  skills: [
    // --- Verified from Resume ---
    {
      name: "Python",
      category: "core",
      detail: "Scripting, backend logic & AI/ML coursework",
      iconKey: "python",
      fromResume: true,
      enabled: true,
    },
    {
      name: "C",
      category: "core",
      detail: "Procedural programming & data structures",
      iconKey: "c",
      fromResume: true,
      enabled: true,
    },
    {
      name: "Java",
      category: "core",
      detail: "Object-oriented programming & problem solving",
      iconKey: "java",
      fromResume: true,
      enabled: true,
    },
    {
      name: "MS Office (Word, Excel, PowerPoint)",
      category: "core",
      detail: "Documentation, data sheets & technical presentations",
      iconKey: "office",
      fromResume: true,
      enabled: true,
    },

    // --- Frontend ---
    {
      name: "HTML5",
      category: "frontend",
      detail: "Semantic markup & accessibility",
      iconKey: "html",
      enabled: true,
    },
    {
      name: "CSS3",
      category: "frontend",
      detail: "Flexbox, Grid & responsive layouts",
      iconKey: "css",
      enabled: true,
    },
    {
      name: "JavaScript",
      category: "frontend",
      detail: "ES6+, async flows & DOM architecture",
      iconKey: "js",
      enabled: true,
    },
    {
      name: "TypeScript",
      category: "frontend",
      detail: "Strict typing across client & server",
      iconKey: "ts",
      enabled: true,
    },
    {
      name: "React.js",
      category: "frontend",
      detail: "Component state, hooks & reusable UI",
      iconKey: "react",
      enabled: true,
    },
    {
      name: "Next.js",
      category: "frontend",
      detail: "App Router, SSR & full-stack API routes",
      iconKey: "nextjs",
      enabled: true,
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      detail: "Design tokens & utility-first systems",
      iconKey: "tailwind",
      enabled: true,
    },
    {
      name: "Bootstrap",
      category: "frontend",
      detail: "Rapid responsive grid prototyping",
      iconKey: "bootstrap",
      enabled: true,
    },

    // --- Backend ---
    {
      name: "Node.js",
      category: "backend",
      detail: "Event-driven server runtime",
      iconKey: "nodejs",
      enabled: true,
    },
    {
      name: "Express.js",
      category: "backend",
      detail: "Middleware pipelines & modular routing",
      iconKey: "express",
      enabled: true,
    },
    {
      name: "REST APIs",
      category: "backend",
      detail: "Resource modeling, pagination & validation",
      iconKey: "api",
      enabled: true,
    },
    {
      name: "Authentication",
      category: "backend",
      detail: "Role-based access & session security",
      iconKey: "auth",
      enabled: true,
    },
    {
      name: "JWT",
      category: "backend",
      detail: "Stateless token verification & refresh flows",
      iconKey: "jwt",
      enabled: true,
    },

    // --- Database ---
    {
      name: "MongoDB",
      category: "database",
      detail: "Document schemas & aggregation pipelines",
      iconKey: "mongodb",
      enabled: true,
    },
    {
      name: "PostgreSQL",
      category: "database",
      detail: "Relational modeling, joins & indexing",
      iconKey: "postgresql",
      enabled: true,
    },
    {
      name: "MySQL",
      category: "database",
      detail: "Structured SQL queries & transactions",
      iconKey: "mysql",
      enabled: true,
    },
    {
      name: "Firebase",
      category: "database",
      detail: "Realtime sync, auth & cloud storage",
      iconKey: "firebase",
      enabled: true,
    },

    // --- Tools & Platforms ---
    {
      name: "Git",
      category: "tools",
      detail: "Branching, rebasing & clean commit history",
      iconKey: "git",
      enabled: true,
    },
    {
      name: "GitHub",
      category: "tools",
      detail: "Pull requests, code review & CI workflows",
      iconKey: "github",
      enabled: true,
    },
    {
      name: "Postman",
      category: "tools",
      detail: "API endpoint testing & environment suites",
      iconKey: "postman",
      enabled: true,
    },
    {
      name: "VS Code",
      category: "tools",
      detail: "Debugging, linting & productivity extensions",
      iconKey: "vscode",
      enabled: true,
    },
    {
      name: "Docker",
      category: "tools",
      detail: "Containerized local & staging environments",
      iconKey: "docker",
      enabled: true,
    },
    {
      name: "AWS",
      category: "tools",
      detail: "Cloud compute, object storage & IAM basics",
      iconKey: "aws",
      enabled: true,
    },
    {
      name: "Vercel",
      category: "tools",
      detail: "Preview deployments & edge production hosting",
      iconKey: "vercel",
      enabled: true,
    },
  ],

  /**
   * PLACEHOLDER EXPERIENCE TIMELINE
   * -------------------------------------------------------------------------
   * No formal corporate roles were listed on the attached resume.
   * These clearly marked placeholders give you a ready-made vertical timeline
   * structure to replace with your actual internships, freelance projects, or
   * engineering roles.
   */
  experience: [
    {
      id: "exp-placeholder-1",
      company: "[Placeholder Company Name 1]",
      role: "Full Stack Developer (Placeholder)",
      duration: "Month YYYY – Present",
      location: "Remote / Hyderabad, India (Editable)",
      summary:
        "Replace this placeholder entry with your current or most recent full-stack engineering role, internship, or long-term freelance engagement.",
      responsibilities: [
        "Architect and maintain responsive full-stack web features using Next.js, TypeScript, and Node.js.",
        "Design RESTful API endpoints with schema validation, structured error handling, and JWT authentication.",
        "Collaborate with designers and backend engineers during sprint planning and code reviews.",
      ],
      achievements: [
        "[Placeholder Achievement] Reduced page load latency and improved Core Web Vitals through code splitting and query optimization.",
        "[Placeholder Achievement] Delivered end-to-end feature modules on schedule with zero critical production regressions.",
      ],
      technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
      isPlaceholder: true,
    },
    {
      id: "exp-placeholder-2",
      company: "[Placeholder Company Name 2]",
      role: "Software / Web Developer (Placeholder)",
      duration: "Month YYYY – Month YYYY",
      location: "Bengaluru / Remote (Editable)",
      summary:
        "Customize this placeholder with a previous engineering position, software internship, or capstone team lead experience.",
      responsibilities: [
        "Implemented reusable UI components and dashboard views backed by MongoDB and Express.js APIs.",
        "Debugged cross-browser layout defects and improved mobile responsiveness across key user flows.",
        "Wrote automated validation rules and API documentation using Postman collections.",
      ],
      achievements: [
        "[Placeholder Achievement] Streamlined internal admin workflows by consolidating multi-step forms into a unified interface.",
        "[Placeholder Achievement] Built reusable form and table primitives adopted across multiple internal modules.",
      ],
      technologies: ["React.js", "JavaScript", "Express.js", "MongoDB", "Git"],
      isPlaceholder: true,
    },
    {
      id: "exp-placeholder-3",
      company: "[Placeholder Company / Academic Lab]",
      role: "Junior Developer / Technical Trainee (Placeholder)",
      duration: "Month YYYY – Month YYYY",
      location: "Srikakulam, India (Editable)",
      summary:
        "Use this slot for early development experience, coding bootcamps, or university software projects.",
      responsibilities: [
        "Built foundational scripts and backend utilities in Python, Java, and C.",
        "Integrated relational MySQL schemas with clean frontend templates.",
        "Practiced version control workflows with Git and GitHub pull requests.",
      ],
      achievements: [
        "[Placeholder Achievement] Completed full-stack training milestones and peer code walkthroughs.",
      ],
      technologies: ["Python", "Java", "HTML5", "CSS3", "MySQL"],
      isPlaceholder: true,
    },
  ],

  // Real co-curricular activities from Annepu Akhila's resume
  coCurricular: [
    {
      title: "Community Service & Event Volunteering",
      organization: "Local Events & Social Initiatives",
      description:
        "Participated in community service activities, volunteering in local events and social initiatives while collaborating across diverse teams.",
    },
    {
      title: "Creative Crafting & Exhibition Design",
      organization: "College & Community Exhibitions",
      description:
        "Engaged in crafting and DIY projects, contributing to event decorations and creative exhibitions with strong attention to visual detail.",
    },
  ],

  /**
   * FEATURED PROJECTS (EDITABLE PLACEHOLDERS)
   * -------------------------------------------------------------------------
   * Replace titles, descriptions, repository links, live URLs, and screenshots
   * in public/images/projects/ as you publish your own repositories.
   */
  projects: [
    {
      id: "proj-ecommerce",
      title: "NovaCart — E-Commerce Application",
      category: "Full Stack",
      description:
        "Editable placeholder for a full-featured online storefront with product discovery, cart state management, secure checkout workflows, and order tracking.",
      image: "/images/projects/ecommerce.svg",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
      features: [
        "Faceted product search, category filtering, and dynamic cart drawer",
        "JWT-protected user accounts, saved addresses, and order history",
        "RESTful inventory endpoints with server-side Zod input validation",
      ],
      githubUrl: "https://github.com/your-github-username/ecommerce-placeholder",
      liveUrl: "https://ecommerce-placeholder.vercel.app",
      featured: true,
      isPlaceholder: true,
    },
    {
      id: "proj-admin-dashboard",
      title: "PulseOps — Admin Dashboard",
      category: "Frontend",
      description:
        "Editable placeholder for an operations and analytics command center featuring KPI cards, interactive trend charts, and filterable data tables.",
      image: "/images/projects/admin-dashboard.svg",
      techStack: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Framer Motion"],
      features: [
        "Role-aware sidebar navigation and responsive multi-panel grid",
        "Searchable, sortable audit and customer transaction tables",
        "Smooth micro-interactions and dark-first visual hierarchy",
      ],
      githubUrl: "https://github.com/your-github-username/admin-dashboard-placeholder",
      liveUrl: "https://admin-dashboard-placeholder.vercel.app",
      featured: true,
      isPlaceholder: true,
    },
    {
      id: "proj-task-manager",
      title: "FlowBoard — Task Management System",
      category: "Full Stack",
      description:
        "Editable placeholder for a collaborative sprint and workflow tracker enabling teams to organize tasks, priorities, and deadlines cleanly.",
      image: "/images/projects/task-manager.svg",
      techStack: ["Next.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
      features: [
        "Multi-column Kanban workflow with status, priority, and tag filters",
        "Role-based workspace permissions and persistent activity logs",
        "Optimistic UI updates backed by validated REST API mutations",
      ],
      githubUrl: "https://github.com/your-github-username/task-manager-placeholder",
      liveUrl: "https://task-manager-placeholder.vercel.app",
      featured: true,
      isPlaceholder: true,
    },
    {
      id: "proj-fullstack-app",
      title: "NexusAPI — Full Stack Web Application",
      category: "Backend & Systems",
      description:
        "Editable placeholder for a scalable full-stack workspace platform integrating Python/Node services, authentication gateways, and relational storage.",
      image: "/images/projects/fullstack-app.svg",
      techStack: ["Node.js", "Python", "MySQL", "Docker", "AWS"],
      features: [
        "Modular API gateway with structured logging and rate-limit readiness",
        "Containerized local development environment via Docker",
        "Automated request validation and cloud-ready deployment configuration",
      ],
      githubUrl: "https://github.com/your-github-username/fullstack-app-placeholder",
      liveUrl: "https://fullstack-app-placeholder.vercel.app",
      featured: true,
      isPlaceholder: true,
    },
  ],

  /**
   * EDUCATION & CERTIFICATIONS
   * -------------------------------------------------------------------------
   * Education entries below come directly from Annepu Akhila's resume.
   * Set `enabled: false` if you prefer to hide this section.
   */
  educationSection: {
    enabled: true,
    education: [
      {
        id: "edu-btech",
        degree: "B.Tech in Artificial Intelligence and Machine Learning",
        institution:
          "Sri Venkateswara College of Engineering and Technology, Etcherla, Srikakulam",
        duration: "2022 – 2026",
        score: "CGPA: 7.15",
        highlights: [
          "Core coursework in Python, C, Java, Data Structures, and AI/ML fundamentals",
          "Active participant in community service initiatives and creative college exhibitions",
        ],
      },
      {
        id: "edu-inter",
        degree: "Intermediate (M.P.C) — Board of Intermediate Education",
        institution: "Krishna Sai Junior College, Sompeta",
        duration: "2020 – 2022",
        score: "Marks: 686 / 1000",
      },
      {
        id: "edu-ssc",
        degree: "Secondary School Certificate (SSC) — Board of Secondary Education",
        institution: "Z.P. High School, Palavalasa",
        duration: "2019 – 2020",
        score: "CGPA: 9.0 / 10.0",
      },
    ],
    certifications: [
      {
        id: "cert-placeholder-1",
        title: "[Placeholder] Full Stack Web Development Certification",
        issuer: "[Issuing Organization / Platform]",
        year: "YYYY",
        credentialUrl: "https://example.com/credential-placeholder",
        isPlaceholder: true,
      },
      {
        id: "cert-placeholder-2",
        title: "[Placeholder] Python / Cloud & Database Fundamentals",
        issuer: "[Issuing Organization / Platform]",
        year: "YYYY",
        credentialUrl: "https://example.com/credential-placeholder",
        isPlaceholder: true,
      },
    ],
  },

  contact: {
    heading: "Let's Build Something Amazing Together",
    subheading:
      "Have a full-stack role, internship, freelance project, or technical collaboration in mind? Send a message directly and I'll get back to you promptly.",
    responseTime: "Typically replies within 24 hours",
  },

  footer: {
    tagline:
      "Full Stack Developer & AI/ML graduate crafting fast, accessible, and scalable web applications.",
  },
};

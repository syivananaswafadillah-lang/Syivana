import { ExperienceItem, SkillCategory, ProjectItem, SocialLinks, AchievementItem } from "../types";

export const PERSONAL_INFO = {
  fullName: "Syivana Nasywa Fadillah",
  role: "Full-Stack Web Developer & Backend Enthusiast",
  subRole: "Informatics Student | Cloud & AI Engineering Advocate",
  university: "Padjadjaran University",
  major: "Informatics (Teknik Informatika)",
  location: "Bandung, Indonesia",
  bio: "A highly driven Informatics student with a passion for building robust backend services, scalable cloud infrastructures, and high-fidelity interactive user interfaces. I bridge the gap between architectural elegance and seamless visual experiences, leveraging modern web tech stacks to solve real-world problems.",
  detailedBio: "As an Informatics major, my journey started with structural programming and algorithms, which evolved into a fascination with web systems. Today, I build full-stack solutions with special emphasis on system performance, API optimization, and clean UI design. I actively collaborate in student organisations, hackathons, and software engineering teams to continually sharpen my leadership and technical expertise. My ultimate goal is to craft digital products that make a positive, measurable impact on society.",
  avatarUrl: "/src/assets/images/syivana_avatar_1783748452583.jpg",
};

export const SOCIAL_LINKS: SocialLinks = {
  github: "https://github.com/syivananaswa",
  linkedin: "https://linkedin.com/in/syivana-nasywa-fadillah",
  email: "syivananaswafadillah@gmail.com",
  cvUrl: "#", // will be downloadable via client-side PDF simulator
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "TypeScript / JavaScript", level: "Expert" },
      { name: "Python", level: "Advanced" },
      { name: "Go (Golang)", level: "Intermediate" },
      { name: "PHP", level: "Intermediate" },
      { name: "HTML & CSS", level: "Expert" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js", level: "Expert" },
      { name: "Next.js", level: "Advanced" },
      { name: "Node.js (Express / NestJS)", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Laravel", level: "Intermediate" },
    ],
  },
  {
    title: "Databases & DevOps",
    skills: [
      { name: "PostgreSQL / MySQL", level: "Advanced" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
      { name: "Git & GitHub", level: "Expert" },
      { name: "Google Cloud Platform (GCP)", level: "Intermediate" },
    ],
  },
  {
    title: "Soft Skills & Management",
    skills: [
      { name: "Agile / Scrum Methodology", level: "Advanced" },
      { name: "UI/UX & Figma", level: "Advanced" },
      { name: "Technical Writing", level: "Intermediate" },
      { name: "Team Collaboration", level: "Expert" },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full-Stack Developer Intern",
    organization: "PT Telkom Indonesia",
    location: "Bandung, Indonesia",
    period: "Feb 2026 - Present",
    type: "work",
    description: [
      "Collaborated in a team of 5 to re-architect internal reporting dashboards, increasing data loading speeds by 35% through API caching.",
      "Built serverless backend APIs using Node.js and Google Cloud Functions to process batch CSV logs from regional telecommunication centers.",
      "Designed highly interactive and responsive web layouts with React.js, Tailwind CSS, and Recharts, adhering to tight accessibility guidelines.",
    ],
    skills: ["React.js", "Express.js", "GCP", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "exp-2",
    role: "Head of Web Development Division",
    organization: "Himpunan Mahasiswa Informatika (HMIF)",
    location: "Kampus UNPAD",
    period: "Jan 2025 - Dec 2025",
    type: "organization",
    description: [
      "Led a cross-functional team of 12 students to build, deploy, and maintain the department's flagship portal and academic events website.",
      "Established standard repository workflows (GitHub Actions, PR reviews) that minimized code integration conflicts and accelerated feature deliveries.",
      "Mentored junior student members on React.js, modern CSS layout patterns, and robust API integration practices.",
    ],
    skills: ["React.js", "Next.js", "Tailwind CSS", "Git & GitHub", "Project Management"],
  },
  {
    id: "exp-3",
    role: "Computer Networks & System Security Assistant",
    organization: "Informatics Department Laboratory",
    location: "Kampus UNPAD",
    period: "Aug 2024 - Dec 2025",
    type: "organization",
    description: [
      "Assisted 80+ students in weekly practical laboratories on subnetting, network configurations, server virtualization, and basic pen-testing workflows.",
      "Evaluated and graded students' laboratory journals, practical exams, and miniature network project designs.",
      "Maintained lab VM instances and configured local firewall permissions to ensure continuous, high-availability sandbox environments.",
    ],
    skills: ["Linux System", "Network Configuration", "Virtualization", "Firewall Policy"],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-1",
    title: "SajiMed - AI Nutritional Guide",
    description: "An intelligent web application helping users analyze meal ingredients, track calories, and receive personalized health and recipe suggestions utilizing generative AI.",
    longDescription: "SajiMed is an AI-powered nutritional wellness platform built to address dietary issues in urban college students. Users take a photo of their meals or input their daily food lists, and the system instantly categorizes nutrition parameters and visualizes calorie summaries. Integrated with Google Gemini models to provide customized, budget-friendly culinary suggestions.",
    category: "AI/Data Science",
    techStack: ["React.js", "Node.js", "Gemini API", "Tailwind CSS", "Chart.js"],
    githubUrl: "https://github.com/syivananaswa/sajimed-ai",
    liveUrl: "https://sajimed-ai.example.com",
    imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    featured: true,
    achievements: [
      "1st Winner in National Student Hackathon 2025 under Health Tech Category.",
      "Integrated complex serverless image analysis proxy to securely request Gemini API without exposing credentials."
    ]
  },
  {
    id: "proj-2",
    title: "E-Karsa - Academic Innovation Platform",
    description: "A collaborative hub for Indonesian students to showcase research prototypes, share source codes, and invite professional mentors for product commercialization.",
    longDescription: "E-Karsa solves the gap between academic research and commercial software industries. It is a full-stack platform where engineering students can post current capstone projects, write technical documentation in Markdown, and easily receive comments, suggestions, or mentoring requests from verify tech professionals.",
    category: "Web App",
    techStack: ["React.js", "Next.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/syivananaswa/e-karsa-portal",
    liveUrl: "https://e-karsa.example.com",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    featured: true,
    achievements: [
      "Onboarded over 450 active student developers across 3 colleges in the first 2 months.",
      "Optimized database indexing on project query searches, reducing page load delays from 1.8s to 210ms."
    ]
  },
  {
    id: "proj-3",
    title: "Pustaka-Ku - Open API & Admin Panel",
    description: "A robust, highly optimized administration dashboard and RESTful API built for public library digitalization, handling heavy inventory tracking securely.",
    longDescription: "Pustaka-Ku is a library manager software emphasizing high-concurrency request processing. It supports granular role-based access control (RBAC), automatic return date penalty counters, bulk books registration from JSON schemas, and exports beautiful monthly circulation reports in Excel/PDF formats.",
    category: "Backend",
    techStack: ["Go (Golang)", "React.js", "PostgreSQL", "Docker", "JWT", "Redis"],
    githubUrl: "https://github.com/syivananaswa/pustakaku-api",
    liveUrl: undefined,
    imageUrl: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
    featured: false,
    achievements: [
      "Built with Golang using clean architecture principles, guaranteeing sub-50ms API responses under 1000 requests per second.",
      "Integrated Redis caching layer for heavy catalog searches, minimizing database connection exhaustion."
    ]
  },
  {
    id: "proj-4",
    title: "VibeDraft - UI Kit Design System",
    description: "An elegant, highly accessible, and customizable Figma-to-Tailwind design system focusing on modular dashboard components and rich data charts.",
    longDescription: "VibeDraft is an open-source visual design system engineered using Figma Tokens and CSS variables. Created for developers who want to boot modern dashboards quickly with strict WCAG AAA color contrast compliance and seamless keyboard-traversable navigation widgets.",
    category: "UI/UX Design",
    techStack: ["Figma", "Tailwind CSS", "React.js", "Storybook"],
    githubUrl: "https://github.com/syivananaswa/vibedraft-uikit",
    liveUrl: "https://vibedraft.example.com",
    imageUrl: "https://images.unsplash.com/photo-1541462608141-27b2864e4037?auto=format&fit=crop&q=80&w=800",
    featured: false,
    achievements: [
      "Created 40+ atomic visual elements and 12 complete full-page layouts with seamless light/dark parameters.",
      "Starred by 120+ GitHub developers in its first launch week on Product Hunt."
    ]
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: "1st Place Winner - HealthTech Hackathon",
    issuer: "Ministry of Communication and Informatics (Kemenkominfo)",
    year: "2025",
    description: "Awarded top honor among 120+ nationwide student teams for presenting SajiMed, a scalable AI-driven diet planner for college student wellness."
  },
  {
    title: "Outstanding Lab Assistant of the Semester",
    issuer: "UNPAD Informatics Department",
    year: "2025",
    description: "Recognized for excellent pedagogy, detailed grading, and maintaining a 99.8% uptime on the local system security sandbox servers."
  },
  {
    title: "Google Cloud Certified Associate Cloud Engineer",
    issuer: "Google Cloud Platform",
    year: "2025",
    description: "Demonstrated professional ability to deploy, monitor, and configure robust GCP-orchestrated container apps and cloud storage volumes."
  }
];

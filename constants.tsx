import React from "react";
import { Project, SkillCategory, WorkExperience, Education } from "./types";

const VITE_RESUME = (import.meta as any).env?.VITE_RESUME_URL as
  | string
  | undefined;

export const PERSONAL_INFO = {
  name: "Nick Sycz",
  title: "Full-Stack Software Engineer",
  location: "Kanagawa, Japan",
  email: "n.g.sycz@gmail.com",
  github: "https://github.com/nicholassycz",
  linkedin: "https://linkedin.com/in/nicholas-sycz",
  resumeUrl:
    "https://1drv.ms/w/c/7a8cd68d43a8a681/IQTPWV9p_FjqRIS-GEla3F_0AfT95R05-5whOMAaQXQw0Ig?em=2",
  summary:
    "Full-stack software engineer with 7+ years of experience developing production applications, REST APIs, e-commerce platforms, and internal business systems. Experienced with React, TypeScript, C#/.NET, and PHP/Laravel, with strengths in payment integrations, application security, performance optimization, and automated testing.",
};

export const WORK_HISTORY: WorkExperience[] = [
  {
    id: "w0",
    company: "Tangle Inc.",
    role: "Senior Software Engineer (Contract)",
    location: "Hybrid – Tokyo, Japan",
    start: "Oct 2026",
    end: "Present",
    description: "Payment, booking, and partner integrations across a Laravel API, Next.js web applications, and React Native mobile apps.",
    // Integrations, Stripe, tests, security, B2B tooling
    siteHighlights: [0, 2, 3, 5, 7],
    achievements: [
      "Led integrations for hotel inventory (Temairazu) and activity ticketing (Linktivity) across Laravel APIs, Next.js web applications, and React Native apps; designed data models, API workflows, and background synchronization jobs.",
      "Took ownership of an unfinished third-party activity ticketing integration across Laravel, Next.js, and React Native; implemented partner change-review controls ahead of release.",
      "Developed and stabilized Stripe payment, cancellation, refund, and webhook workflows, correcting cases involving charges without bookings and incorrect or silently failed refunds.",
      "Expanded automated tests for a third-party ticketing integration from 3 to approximately 250, improving validation of payment, refund, booking, and business-critical workflows.",
      "Established automated testing and CI workflows across backend, web, and mobile applications using PHPUnit, Vitest, Playwright, Jest, Maestro, and GitHub Actions.",
      "Resolved authentication and authorization vulnerabilities affecting privileged API endpoints and access to sensitive booking information, and hardened API error handling.",
      "Added request correlation IDs, structured logs, and Sentry context to improve diagnostics; identified middleware that misreported application errors as authentication failures.",
      "Developed initial B2B hotel distribution tooling: a Next.js staff dashboard, Firebase authentication, role-restricted APIs, and encrypted hotel credentials.",
      "Implemented multi-currency functionality across API, web, and mobile applications and improved navigation and campaign landing pages.",
    ],
  },
  {
    id: "w1",
    company: "College Recruiter",
    role: "Software Engineer (Contract)",
    location: "Remote",
    start: "Apr 2026",
    end: "Aug 2026",
    description: "Data collection and scraper systems built on .NET, JavaScript, and Selenium.",
    achievements: [
      "Maintained and troubleshot .NET and JavaScript systems supporting Selenium-based data collection and scraper workflows.",
      "Monitored production logs, investigated scraper failures, and supported operational stability.",
    ],
  },
  {
    id: "w2",
    company: "Benco Dental",
    role: "Software Engineer",
    location: "USA – Remote",
    start: "Apr 2021",
    end: "Nov 2025",
    description: "Built and maintained the e-commerce platform that supplies dental offices across the US.",
    achievements: [
      "Designed and developed a full-stack pricing management application with minimum-price enforcement, approval workflows, and audit trails, enabling sales teams to manage pricing exceptions.",
      "Introduced Redis caching for frequently accessed homepage APIs, eliminating an approximately 8-second database operation.",
      "Implemented Elasticsearch search enhancements that reduced search time by approximately 50%.",
      "Built and modernized React/Redux e-commerce features for customer accounts, product discovery, ordering, and pricing workflows, improving component reuse and maintainability.",
      "Created Playwright and Artillery performance monitoring workflows to measure Largest Contentful Paint, surface bottlenecks, and capture failed-run screenshots.",
      "Wrote unit and integration tests using Vitest, xUnit, Moq, and Playwright, including coverage that detected a purchasing-workflow regression.",
      "Developed internal product comparison and bulk import capabilities across React, C#/.NET services, and SQL Server.",
    ],
  },
  {
    id: "w3",
    company: "Anovaa",
    role: "Software Developer",
    location: "Malvern, PA, USA",
    start: "Jul 2019",
    end: "Apr 2021",
    description: "Client-facing web development and a loan origination platform.",
    achievements: [
      "Built and maintained client-facing landing pages using C# Razor, HTML, CSS, jQuery, and MySQL.",
      "Contributed React, C#, and MariaDB functionality to a loan origination platform and supported application debugging and maintenance.",
    ],
  },
];

export const EDUCATION_HISTORY: Education[] = [
  {
    id: "e1",
    school: "Indiana University of Pennsylvania",
    degree: "B.A. Computer Science",
    period: "Graduated Dec 2018",
    level: 'higher',
    description: "Focused on software development, algorithms, data structures, and computer systems. Built projects in Java, JavaScript, Python, COBOL, and SQL.",
    highlights: ["GPA: 3.8/4.0", "Magna Cum Laude", "Cum Laude", "Provost's Scholar", "Dean's List (all semesters)"]
  },
  {
    id: "e2",
    school: "Indiana University of Pennsylvania",
    degree: "B.A. Criminology",
    period: "Graduated Dec 2018",
    level: 'higher',
    description: "Developed strong analytical and research skills through coursework in criminal behavior, statistics, forensics and investigative methodology. Built a foundation in evidence-based problem solving.",
    highlights: ["GPA: 3.8/4.0", "Magna Cum Laude", "Cum Laude", "Provost's Scholar", "Dean's List (all semesters)"]
  },
  {
    id: "e3",
    school: "Pennsylvania Highlands Community College",
    degree: "A.S. Criminal Justice / Police Science",
    period: "Graduated Dec 2014",
    level: 'intermediate',
    description: "Expanded on foundational criminal justice concepts with coursework in legal studies, public policy, and applied justice systems. Strengthened communication and analytical reasoning skills.",
    highlights: ["Dean's List (all semesters)"]
  },
];

export const PROJECTS: Project[] = [
  {
    id: "5",
    title: "Benco Dental | Pricing Management Application",
    description:
      "A full-stack internal application that lets sales teams manage pricing exceptions, with minimum-price enforcement, approval workflows, and audit trails.",
    stack: ["React", "C#", ".NET", "SQL Server"],
    imageUrl: "https://picsum.photos/800/600?random=5",
    contributions: [
      "Designed and developed the application end to end, from SQL Server data model to C#/.NET services and React UI.",
      "Enforced minimum prices with approval workflows so exceptions are reviewed before they reach customers.",
      "Recorded every pricing change in an audit trail for accountability and reporting.",
    ],
    isProprietary: true,
  },
  {
    id: "1",
    title: "Benco Dental | shop.benco.com",
    description:
      "Benco's flagship e-commerce platform supporting product search, purchasing, order history, subscriptions, and internal analytics and pricing tools.",
    stack: ["React", "TypeScript", "C#", ".NET Core", "Redis", "Elasticsearch"],
    imageUrl: "https://picsum.photos/800/600?random=1",
    link: "https://shop.benco.com",
    contributions: [
      "Introduced Redis caching for frequently accessed homepage APIs, eliminating an approximately 8-second database operation.",
      "Implemented Elasticsearch search enhancements that reduced search time by approximately 50%.",
      "Built Playwright and Artillery performance monitoring to measure Largest Contentful Paint against the 2.5-second target, surface bottlenecks, and capture failed-run screenshots.",
      "Built and modernized React/Redux features for customer accounts, product discovery, ordering, and pricing while migrating from a Razor frontend to React.",
      "Wrote unit and integration tests with Vitest, xUnit, Moq, and Playwright, including coverage that caught a purchasing-workflow regression.",
      "Collaborated across multiple teams to support major releases and build mission critical features for the sales and analytics teams.",
    ],
    isProprietary: true,
  },
  {
    id: "2",
    title: "Benco Dental | Internal Product Comparison Tool",
    description:
      "A tool used by sales and analytics teams to compare competitor products against Benco’s catalog, streamline quoting, and generate accurate product substitutions.",
    stack: ["React", "C#", ".NET", "SQL Server", "LINQ"],
    imageUrl: "https://picsum.photos/800/600?random=2",
    contributions: [
      "Developed product comparison and bulk import capabilities across React, C#/.NET services, and SQL Server.",
      "Implemented product number sanitization logic to ensure consistent comparisons and prevent downstream failures.",
      "Refactored service layers and implemented LINQ queries, reducing mismatched data and improving report accuracy.",
      "Improved frontend workflow by validating inputs client-side, preventing invalid submissions."
    ],
    isProprietary: true,
  },
  {
    id: "4",
    title: "Job Journey",
    description:
      "A self-hosted, multi-tenant job application tracker for recording applications, interviews, ghostings and follow-ups, with analytics on application status and pacing.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
    imageUrl: "https://picsum.photos/800/600?random=4",
    github: "https://github.com/NicholasSycz/job-tracking-app",
    contributions: [
      "Built a multi-tenant tracker with React, TypeScript, Node.js/Express, Prisma, PostgreSQL, JWT authentication, and REST APIs.",
      "Implemented interview and application tracking plus analytics on application statuses and pacing.",
      "Deployed the frontend and API on a self-hosted Raspberry Pi using Nginx and PostgreSQL.",
      "Planned: a browser extension for saving job postings and setting reminders."
    ],
    isProprietary: false,
  },
  {
    id: "6",
    title: "Side-Scroller 2D Game",
    description:
      "An original, story-driven fantasy side-scroller, currently in progress in a private repository.",
    stack: ["Phaser", "TypeScript", "Vite"],
    imageUrl: "https://picsum.photos/800/600?random=6",
    contributions: [
      "Developing gameplay with Phaser, TypeScript, and Vite.",
      "Organizing development through GitHub issues and milestones.",
    ],
    isProprietary: true,
  },
  {
    id: "3",
    title: "Personal Portfolio Website",
    description:
      "A personal portfolio website to showcase my projects, skills, and life experience as a full-stack engineer.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "https://picsum.photos/800/600?random=3",
    github: "https://github.com/NicholasSycz/portfolio",
    contributions: [
      "Designed and developed a responsive and visually appealing portfolio website using React and Tailwind CSS.",
      "Built scroll-driven reveal, parallax, and timeline animations that respect reduced-motion settings."
    ],
    isProprietary: false,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["C#", "TypeScript", "JavaScript", "PHP", "SQL"].map((name) => ({ name })),
  },
  {
    name: "Backend & Data",
    skills: [
      "ASP.NET Core", "ASP.NET MVC", ".NET", "Laravel", "Node.js", "Express",
      "SQL Server", "MySQL", "PostgreSQL", "Redis", "Elasticsearch", "REST APIs",
    ].map((name) => ({ name })),
  },
  {
    name: "Frontend & Mobile",
    skills: ["React", "Next.js", "React Native", "Redux Toolkit", "Tailwind CSS", "HTML", "CSS"].map((name) => ({ name })),
  },
  {
    name: "Testing & DevOps",
    skills: [
      "PHPUnit", "xUnit", "Vitest", "Jest", "Playwright", "Selenium",
      "Maestro", "GitHub Actions", "PHPStan", "Git",
    ].map((name) => ({ name })),
  },
  {
    name: "Integrations & Monitoring",
    skills: ["Stripe", "Firebase Authentication", "Sentry", "Structured logging"].map((name) => ({ name })),
  },
];

/**
 * Resume-only content, combined from the general and .NET resumes. Experience and
 * skills on the resume come from WORK_HISTORY and SKILL_CATEGORIES above.
 */
export const RESUME = {
  fullName: "Nicholas Gabriel Sycz",
  title: "Senior Full-Stack Software Engineer",
  summary:
    "Full-stack software engineer with 7+ years building and supporting production web applications, REST APIs, e-commerce platforms, and database-driven business systems. Nearly five years of experience with C#, ASP.NET/.NET, React, TypeScript, and SQL Server at Benco Dental, delivering pricing workflows, internal tools, and measurable performance improvements. Also experienced with PHP/Laravel, with recent work spanning payment integrations, application security, production troubleshooting, and automated testing across web, mobile, and backend applications.",
  projects: [
    {
      name: "Job Journey",
      link: "https://github.com/NicholasSycz/job-tracking-app",
      bullets: [
        "Built a multi-tenant job application tracker with React, TypeScript, Node.js/Express, Prisma, PostgreSQL, JWT authentication, and REST APIs.",
        "Implemented interview and application tracking, with analytics on application statuses and pacing.",
        "Deployed the frontend and API on a self-hosted Raspberry Pi using Nginx and PostgreSQL.",
      ],
    },
    {
      name: "Side-Scroller 2D Game",
      note: "Private repo (in progress)",
      bullets: [
        "Developing an original story-driven fantasy game using Phaser, TypeScript, and Vite; organizing gameplay development through GitHub issues and milestones.",
      ],
    },
  ] as { name: string; link?: string; note?: string; bullets: string[] }[],
  education: [
    {
      school: "Indiana University of Pennsylvania",
      credential: "B.A. Computer Science; B.A. Criminology",
      date: "Dec 2018",
    },
    {
      school: "Pennsylvania Highlands Community College",
      credential: "A.S. Criminal Justice / Police Science",
      date: "Dec 2014",
    },
  ],
};

export const ICONS = {
  Github: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
  ),
  Send: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  ),
  External: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 22 3 22 10"></polyline><line x1="10" y1="14" x2="22" y2="3"></line></svg>
  ),
  Bot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>
  ),
  Download: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
  ),
  Briefcase: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
  ),
  Academic: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
  )
};
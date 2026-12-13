import type { PortfolioData } from "../types/portfolio";

export const portfolioData: PortfolioData = {
  profile: {
    fullName: "Kelvin Oppong Agyeman",
    brandMark: "KOA",
    title: "Software Engineer | Backend Development",
    heroDescription:
      "Building backend systems, REST APIs and database-driven applications that power reliable digital products.",
    availabilityNote:
      "Open to Backend Engineering Opportunities and Collaborations.",
    portraitImage: "/images/portfolio-photo-cutout.png",
    portraitAlt:
      "Monochrome studio portrait of the software engineer facing toward the left against a soft white studio backdrop",
    email: "kelvinagyeman11@gmail.com",
    githubUrl: "https://github.com/kelvin-agyeman",
    linkedinUrl: "https://www.linkedin.com/in/kelvin-agyeman-83b2142a7",
    resumeUrl: "/Kelvin_Oppong_Agyeman_Resume.pdf",
  },

  navItems: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "services", label: "Services", href: "#services" },
    { id: "portfolio", label: "Portfolio", href: "#portfolio" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  about: {
    heading: "About Me",
    paragraphs: [
      "I am a Software Engineer focused on backend development, with an interest in building reliable, scalable and maintainable software systems.",
      "My work focuses on designing and developing REST APIs, implementing application logic, working with databases and integrating services that power web and mobile applications.",
      "I also have practical experience in IT support and exposure to systems administration, particularly in Windows-based enterprise environments.",
    ],
    hireMeHeading: "Hire Me",
    hireMeDescription:
      "Have a web or mobile application that needs a reliable backend? Need help developing APIs, managing databases or integrating external services? Let's discuss how I can contribute.",
    hireMeCtaLabel: "Contact Me",
  },

  servicesHeading: "Services",
  servicesIntro:
    "I build and maintain the backend systems that power modern web and mobile applications.",
  services: [
    {
      id: "backend-rest-apis",
      badge: "Backend",
      title: "Backend Development & REST APIs",
      description:
        "Development of structured, secure and maintainable backend applications and REST APIs for web and mobile platforms.",
      capabilities: "Node.js, Express.js and TypeScript.",
    },
    {
      id: "database-design",
      badge: "Databases",
      title: "Database Design & Management",
      description:
        "Designing database structures, managing data relationships and building reliable data access layers for applications.",
      capabilities: "PostgreSQL, Prisma ORM, MongoDB and database integration.",
    },
    {
      id: "auth-api-integrations",
      badge: "Security & APIs",
      title: "Authentication & API Integrations",
      description:
        "Implementing authentication, authorization, request validation and integrations with external services and APIs.",
      capabilities:
        "Authentication, authorization, request validation and external APIs.",
    },
    {
      id: "it-support-systems",
      badge: "IT & Systems",
      title: "IT Support & Systems Administration",
      description:
        "Technical support, operating system and application troubleshooting, user administration, device setup and Windows-based IT environments.",
      capabilities: "Windows Server, Active Directory and Microsoft Intune.",
    },
  ],

  projectsHeading: "Selected Projects",
  projectsSubtitle: "A selection of software projects I have worked on.",
  projectFilters: ["All", "Backend", "Systems", "In Progress"],
  projects: [
    {
      id: "campus-issue-management",
      title: "AI-Powered Campus Issue Management System",
      categoryLabel: "Backend / AI Integration",
      filterTags: ["Backend"],
      description:
        "A campus-focused software project designed to support the reporting and management of issues within a university environment, with AI-powered capabilities.",
      status: "Completed",
      isInProgress: false,
      visualType: "issue-management",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Zod",
        "JWT",
        "LangChain.js",
        "Groq",
        "Cloudinary",
        "Brevo",
        "Swagger / OpenAPI",
      ],
      githubUrl:
        "https://github.com/kelvin-agyeman/AI-Powered-Campus-Issue-Management-System",
      liveUrl: "https://campus-desk-ten.vercel.app",
      docsUrl: "https://campusdesk-nz62.onrender.com/api-docs",
    },
    {
      id: "exam-room-allocation",
      title: "Examination Room Allocation System",
      categoryLabel: "Backend / Systems",
      filterTags: ["Backend", "Systems"],
      description:
        "A software system developed to support examination room allocation and the management of examination-related room arrangements.",
      status: "Completed",
      isInProgress: false,
      visualType: "room-allocation",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "JavaScript",
        "REST APIs",
        "JWT",
      ],
      githubUrl:
        "https://github.com/kelvin-agyeman/exam-room-allocation-system",
      liveUrl: "https://exam-grid-ten.vercel.app",
      docsUrl: "https://exam-room-allocation.onrender.com/api-docs",
    },

    {
      id: "vin-pos",
      title: "VIN POS",
      categoryLabel: "Backend / Point of Sale System",
      filterTags: ["Backend", "Systems"],
      description:
        "A full-stack point-of-sale and inventory management application designed to help businesses manage products, process sales, track transactions and manage inventory.",
      status: "Completed",
      isInProgress: false,
      visualType: "pos-dashboard",
      technologies: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
      ],
      githubUrl: "https://github.com/kelvin-agyeman/pos-system",
      liveUrl: "https://vin-pos-system.vercel.app",
      docsUrl: "https://vin-pos-system.onrender.com/api-docs",
    },

    {
      id: "troski",
      title: "Troski",
      categoryLabel: "Backend / Transport Technology",
      filterTags: ["Backend", "In Progress"],
      description:
        "A transport technology project exploring ways to digitize aspects of Ghana's trotro transport experience and improve the coordination of passenger and driver activities.",
      status: "In Progress",
      isInProgress: true,
      visualType: "transport-route",
      technologies: ["Node.js", "Express.js"],
      githubUrl: "",
      liveUrl: "",
      docsUrl: "",
    },
  ],

  skillsHeading: "Technical Skills",
  skills: [
    {
      id: "backend-development",
      title: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "JavaScript",
        "TypeScript",
        "REST APIs",
        "Zod",
      ],
    },
    {
      id: "databases",
      title: "Databases",
      items: ["PostgreSQL", "Prisma ORM", "MongoDB", "Mongoose"],
    },
    {
      id: "api-tools",
      title: "API Development and Tools",
      items: ["Swagger / OpenAPI", "Git", "GitHub"],
    },
    {
      id: "systems-it-support",
      title: "Systems and IT Support",
      items: [
        "Basic Networking",
        "Windows Server",
        "Active Directory",
        "Windows troubleshooting",
        "Microsoft Intune",
      ],
    },
  ],

  experienceHeading: "Professional Experience",
  experience: [
    {
      id: "mtn-ghana-internship",
      organization: "MTN Ghana",
      organizationLogo: "/images/MTN-logo.jpg",
      role: "Information Technology Intern",
      period: "September 2026 – October 2026",
      highlights: [
        "Assisted with systems administration in an enterprise IT environment, including operating system configuration, application support, and troubleshooting.",
        "Gained exposure to Microsoft cloud and endpoint management technologies, including Microsoft Intune, alongside Windows Server, Active Directory, and user account management.",
        "Assisted engineers in configuring and deploying company-standard PC environments, installing required enterprise software, and preparing devices for new employee onboarding.",
        "Supported troubleshooting of network connectivity, operating system, and application issues, escalating complex problems when necessary.",
        "Collaborated with engineers to document recurring technical issues, troubleshooting steps, and solutions.",
      ],
    },
    {
      id: "mtn-ghana-internship",
      organization: "MTN Ghana",
      organizationLogo: "/images/MTN-logo.jpg",
      role: "Information Technology Intern",
      period: "October 2025 – November 2025",
      highlights: [
        "Supported enterprise IT infrastructure, including troubleshooting network, OS, and application issues.",
        "Assisted engineers in configuring and deploying company-standard PC environments, including installation of required enterprise software, and regularly reconfigured systems for new employee onboarding.",
        "Collaborated with engineers to document recurring system issues and solutions.",
        "Gained exposure to professional IT workflows and technical problem-solving.",
      ],
    },
  ],

  contact: {
    heading: "Let's Work Together",
    description:
      "Have a project that needs backend development, API integration or technical support? I would be happy to discuss how I can contribute.",
  },
};

export function hasConfiguredValue(
  value: string | undefined | null,
): value is string {
  return Boolean(value && value.trim().length > 0);
}

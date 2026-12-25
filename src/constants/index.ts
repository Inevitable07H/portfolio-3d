import { Github, Linkedin, Mail, FileText, ExternalLink, Award, Users, Cpu, Trophy, Star, BookOpen } from "lucide-react";

export const PROFILE = {
  name: "Vighnesh Chejara",
  headline: "Focused On Growth, Fueled By Innovation.",
  summary: "Cybersecurity Engineer at Tata Consultancy Services with experience in application security, software development, and agentic AI. I combine hands-on assessment and remediation experience with a background in Python, full-stack development, and AI-enabled applications. I enjoy building practical, reliable tools and collaborating across technical teams.",
  email: "Vighnesh2464004@gmail.com",
  social: [
    {
      name: "GitHub",
      url: "https://github.com/Inevitable07H", // Kept from existing
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vighnesh-chejara-9b425b259", // Kept from existing
      icon: Linkedin,
    },
    {
      name: "Email",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=Vighnesh2464004@gmail.com",
      icon: Mail,
    },
  ],
  resume: "https://old-feather-822.linkyhost.page", // Placeholder
};

export const EDUCATION = [
  {
    institution: "SRM Institute of Science and Technology",
    degree: "Master of Computer Applications (MCA)",
    CGPA: "",
    duration: "Oct 2025 - Present",
  },
  {
    institution: "Ghanshyamdas Saraf College, Mumbai",
    degree: "BSc in Information Technology",
    CGPA: "CGPA: 9.75",
    duration: "2022 - 2025",
  },
  {
    institution: "Ghanshyamdas Saraf College, Mumbai",
    degree: "HSC (12th)",
    CGPA: "Percentage: 89%",
    duration: "2022",
  },
  {
    institution: "St. Xavier's High School",
    degree: "SSC (10th)",
    CGPA: "Percentage: 86.20%",
    duration: "2020",
  }
];

export const EXPERIENCE = [
  {
    company: "Tata Consultancy Services (TCS) | CTO Project",
    role: "Cybersecurity Engineer",
    date: "Jun 2026 - Present",
    description: "Performed application security assessments across 15+ modules, features, and applications, identifying and validating 80+ genuine vulnerabilities. Focused on web application authentication, authorization, and access control, and supported remediation validation.",
  },
  {
    company: "Tata Consultancy Services (TCS) | Ignite, Batch B47",
    role: "Graduate Trainee",
    date: "Jan 2026 - May 2026",
    description: "Completed the TCS Ignite training program across multiple technology domains. Led CyberCraft, an AI-assisted SOC simulation and training platform, as an incubator project.",
  },
  {
    company: "26ideas",
    role: "Developer Intern",
    date: "Apr 2024 - Jun 2024",
    description: "Developed an AI-assisted meeting summary workflow with email distribution and contributed to a resume parsing solution. Built front-end components and supported UI design using Next.js and TypeScript.",
    link: "https://withered-feather-76.linkyhost.com"
  }
];

export const PROJECTS = [
  {
    title: "Cipher: Terminal Security Assessment Tool",
    description: "A terminal-based application security assessment tool with codebase and web assessment modes.",
    tech: ["Python", "CLI", "Groq API"],
    link: "https://github.com/Inevitable07H/cipher-project",
  },
  {
    title: "Secrets Scanner: Static Analysis and Secret Detection",
    description: "A static analysis and secret detection project with redacted reporting and scan comparisons.",
    tech: ["Static Analysis", "Secret Detection"],
    link: "https://github.com/Inevitable07H/secrets-scanner",
  },
  {
    title: "Vulnerability Scanner: JWT and IDOR Testing Toolkit",
    description: "An application security testing toolkit covering token and object-access assessments.",
    tech: ["Application Security", "JWT", "IDOR"],
    link: "https://github.com/Inevitable07H/vuln-scanner",
  },
  {
    title: "Dr. Driving",
    description: "Advanced driver-assistance system (ADAS) focusing on vehicle safety and automation.",
    tech: ["Python", "AI", "Computer Vision"], // Inferred
    link: "https://github.com/Inevitable07H/Dr.Drivings",
    linkStatus: "Project link will be added"
  },
  {
    title: "Building My 1st Agent & Multi Agent Using Google API and ADK",
    tech: ["Python", "ADK"],
    link: "https://colab.research.google.com/drive/1rQ4nxYvzxymABOKrEIFP6KV3_skiefXV",
    linkStatus: "Project link will be added"
  },
  {
    title: "Agent Tools & Interoperability with Model Context Protocol (MCP)",
    tech: ["Python", "ADK"],
    link: "https://colab.research.google.com/drive/1QmdcbVhUX52iQiZxHTG_eWMtDMPaX8-4",
    linkStatus: "Project link will be added"
  },
  {
    title: "Context Engineering: Sessions & Memory",
    tech: ["Python", "ADK"],
    link: "https://colab.research.google.com/drive/1JqemF_YmHTJ646rSG9lYm5y3pTGHWRJh",
    linkStatus: "Project link will be added"
  },
  {
    title: "Building Up with the Agent Quality",
    tech: ["Python", "ADK"],
    link: "https://colab.research.google.com/drive/1VyewjFhdFTZeBUV5WXB-YYGRHbwYqOpw",
    linkStatus: "Project link will be added"
  },
  {
    title: "Building Multi-Agent using A2A Protocol & Deploying it.",
    tech: ["Python", "ADK"],
    link: "https://colab.research.google.com/drive/1GL8gtK3-6CM8HOAx3M8iAAlwGGQH390o",
    linkStatus: "Project link will be added"
  },
  {
    title: "Dev_Search",
    description: "A terminal-based developer tool for efficient information searching while coding.",
    tech: ["Python", "Bash", "CLI"],
    link: "https://github.com/Inevitable07H/Dev_Search",
    linkStatus: "Project link will be added"
  },
  {
    title: "WallStudio",
    description: "Upto 8K Image resolution generation within a 3D interactive space.",
    tech: ["TypeScript", "Three.js", "AI"],
    link: "https://github.com/Inevitable07H/WallStudio",
  },
  {
    title: "NexusAI",
    description: "A centralized platform for accessing and managing multiple AI models.",
    tech: ["TypeScript", "AI", "Platform"],
    link: "https://github.com/Inevitable07H/NexusAI",
  },

];

export const SKILLS = {
  technical: [
    "Python", "Java", "JavaScript", "TypeScript", "C++", "React", "Next.js", "Three.js",
    "Django", "Django REST Framework", "Django Channels", "IoT Development", "NLP"
  ],
  tools: [
    "Burp Suite", "Nuclei", "ffuf", "Subfinder", "httpx", "gau", "Dirsearch", "Garak",
    "Kali Linux", "Git", "Docker", "VS Code", "Figma", "Ollama", "Groq API"
  ],
  groups: [
    {
      title: "Application Security",
      items: ["Web Application Penetration Testing", "VAPT", "OWASP Top 10", "IDOR", "BOLA", "Authentication and Authorization Testing", "Reconnaissance", "Static Analysis", "Secrets Detection", "LLM Red Teaming"]
    },
    {
      title: "Identity and Protocols",
      items: ["OAuth 2.0", "OpenID Connect", "JWT", "Keycloak"]
    },
    {
      title: "Agentic AI",
      items: ["MCP", "A2A Protocol", "Google ADK", "Multi-Agent Systems", "LangChain", "LangGraph", "RAG", "Context Engineering", "Prompt Engineering"]
    },
    {
      title: "Data, Infrastructure and Testing",
      items: ["PostgreSQL", "MySQL", "Redis", "Celery", "Jest", "Vitest", "Playwright", "Integration Testing"]
    }
  ],
  soft: ["Leadership", "Communication", "Team Management", "Problem Solving"]
};

export const VOLUNTEER = [
  {
    organization: "Technowizz",
    roles: [
      {
        title: "Event Lead – Technowizz 7.0",
        date: "August 2024",
        impact: "Managed the event end-to-end, coordinating teams and logistics."
      },
      {
        title: "Project Developer – Technowizz 6.0",
        date: "September 2023",
        impact: "Contributed to technical project development and execution."
      }
    ],
    logo: "/logos/technowizz.png" // User will upload
  },
  {
    organization: "Rotaract",
    roles: [
      {
        title: "Digital Communication Director",
        date: "2023–2024",
        impact: "Spearheaded digital communication strategies to increase outreach."
      },
      {
        title: "Chairman – Digital Media",
        date: "2024–2025",
        impact: "Led digital media initiatives and content creation teams."
      }
    ],
    logo: "/logos/rotaract.jpeg" // User will upload
  },
  {
    organization: "GSCC",
    roles: [
      {
        title: "Inter Aavishkar Research Competition.",
        date: "2024",
        impact: "Lead the whole Aavishkar Student Team to help organize, cooperate and maintain the flow, to make sure that event runs smoothly."
      },

    ],

  }
];

export const AWARDS = [
  {
    title: "Ignite Champion Award",
    date: "2026",
    organization: "TCS Ignite Program, Batch B47",
  },
  {
    title: "Winner, Inter-Collegiate Aavishkar Competition",
    date: "",
    organization: "Mumbai University",
  },
  {
    title: "Best Project Award for Dr. Drivings",
    date: "",
    organization: "BSc Information Technology, Third Year",
  },
  {
    title: "Best Student, Self-Finance Course",
    date: "2024",
    organization: "Ghanshaymdas Saraf College",
    image: "/awards/best_student1.jpeg",
    image1: "/awards/best_student2.jpeg",
    image2: "/awards/best_student3.jpeg",
  },
  {
    title: "Academic Rank",
    date: "",
    organization: "1st in Semesters 4 and 5, 2nd in Semesters 1 to 3",
  },
  {
    title: "Gold Medalist, World Scholar's Cup",
    date: "2019",
    organization: "World Scholar's Cup",
  }
];

export const CERTIFICATIONS = [
  {
    name: "Mumbai Hacks 2025",
    organization: "HCL Tech",
    year: "2025",
    link: "https://quiet-silence-634.linkyhost.com/",
    linkText: "View Certificate"
  },
  {
    name: "SOLID Prinicples Every Developers Must Know.",
    organization: "Scaler",
    year: "2025",
    link: "https://falling-dawn-130.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Deloitte Data Analytics Job Simulation",
    organization: "Forage",
    year: "2025",
    link: "https://blue-glitter-677.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Deloitte Technology Job Simulation",
    organization: "Forage",
    year: "2025",
    link: "https://morning-hill-536.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in MYSQL.",
    organization: "MBTB",
    year: "2024",
    link: "https://muddy-wave-40.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in Python.",
    organization: "MBTB",
    year: "2023",
    link: "https://frosty-breeze-220.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in Java Advance.",
    organization: "MBTB",
    year: "2023",
    link: "https://throbbing-wind-931.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in Java Core.",
    organization: "MBTB",
    year: "2023",
    link: "https://icy-sky-717.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in C++.",
    organization: "MBTB",
    year: "2023",
    link: "https://throbbing-firefly-360.linkyhost.com",
    linkText: "View Certificate"
  },
  {
    name: "Programming in C.",
    organization: "MBTB",
    year: "2023",
    link: "https://bitter-forest-33.linkyhost.com",
    linkText: "View Certificate"
  },
  // Add more
];

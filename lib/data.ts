// ============================================================
// Portfolio Data — Lalbabu Yadav
// ============================================================

export const personalInfo = {
  name: "Lalbabu Yadav",
  firstName: "Lalbabu",
  lastName: "Yadav",
  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "AI Developer",
    "Technology Entrepreneur",
    "System Designer",
    "Problem Solver",
  ],
  mission: "I build technology that solves meaningful problems at scale.",
  vision:
    "To create scalable technology companies that improve billions of lives while building lasting wealth through innovation.",
  education: "Bachelor of Technology (Information Technology)",
  email: "lalbabu.yadav@example.com",
  phone: "+91 98765 43210",
  location: "India",
  social: {
    github: "https://github.com/lalbabuyadav",
    linkedin: "https://linkedin.com/in/lalbabuyadav",
    twitter: "https://x.com/lalbabuyadav",
    instagram: "https://instagram.com/lalbabuyadav",
  },
};

export const aboutMe = {
  introduction: [
    "I'm a technology entrepreneur and software engineer driven by an obsession with building systems that work at scale. My journey into technology began with a simple curiosity — how do the products we use every day actually work? That curiosity evolved into a deep passion for engineering, AI, and system design.",
    "Today, I specialize in full-stack development, artificial intelligence, and distributed systems. I don't just write code — I architect solutions. Every project I take on is an opportunity to solve a real problem, learn something new, and push the boundaries of what technology can do.",
    "My long-term goal is to build technology companies that create lasting impact. I believe the most important problems of our generation — in healthcare, education, climate, and access — will be solved by engineers who think like founders and founders who think like engineers.",
  ],
  philosophy:
    "Great engineering is invisible. The best systems are the ones people never have to think about — they just work. I strive to build software that is elegant in its simplicity, robust in its architecture, and meaningful in its impact.",
  values: [
    {
      title: "Curiosity",
      description: "Never stop asking why. The best solutions come from understanding problems deeply.",
      icon: "HiLightBulb",
    },
    {
      title: "Discipline",
      description: "Consistent effort over time compounds into extraordinary results.",
      icon: "HiAcademicCap",
    },
    {
      title: "Ownership",
      description: "Take full responsibility. Ship it, own it, improve it.",
      icon: "HiShieldCheck",
    },
    {
      title: "Innovation",
      description: "Challenge conventions. Build what doesn't exist yet.",
      icon: "HiRocketLaunch",
    },
    {
      title: "Integrity",
      description: "Do the right thing, even when no one is watching.",
      icon: "HiHeart",
    },
    {
      title: "Problem Solving",
      description: "Break complex challenges into elegant, scalable solutions.",
      icon: "HiPuzzlePiece",
    },
    {
      title: "Consistency",
      description: "Show up every day. Small actions repeated create massive outcomes.",
      icon: "HiArrowPath",
    },
  ],
};

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
  experience: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "HiCodeBracket",
    skills: [
      { name: "Python", level: 92, icon: "SiPython", experience: "Advanced" },
      { name: "Java", level: 85, icon: "SiOpenjdk", experience: "Advanced" },
      { name: "JavaScript", level: 90, icon: "SiJavascript", experience: "Advanced" },
      { name: "TypeScript", level: 88, icon: "SiTypescript", experience: "Advanced" },
      { name: "C++", level: 75, icon: "SiCplusplus", experience: "Intermediate" },
      { name: "SQL", level: 82, icon: "SiMysql", experience: "Advanced" },
    ],
  },
  {
    title: "Frontend",
    icon: "HiComputerDesktop",
    skills: [
      { name: "React", level: 92, icon: "SiReact", experience: "Advanced" },
      { name: "Next.js", level: 88, icon: "SiNextdotjs", experience: "Advanced" },
      { name: "HTML5", level: 95, icon: "SiHtml5", experience: "Expert" },
      { name: "CSS3", level: 93, icon: "SiCss3", experience: "Expert" },
      { name: "Tailwind CSS", level: 90, icon: "SiTailwindcss", experience: "Advanced" },
      { name: "Redux", level: 80, icon: "SiRedux", experience: "Intermediate" },
    ],
  },
  {
    title: "Backend",
    icon: "HiServerStack",
    skills: [
      { name: "Node.js", level: 88, icon: "SiNodedotjs", experience: "Advanced" },
      { name: "Express.js", level: 85, icon: "SiExpress", experience: "Advanced" },
      { name: "Spring Boot", level: 78, icon: "SiSpringboot", experience: "Intermediate" },
      { name: "REST APIs", level: 90, icon: "SiPostman", experience: "Advanced" },
      { name: "GraphQL", level: 75, icon: "SiGraphql", experience: "Intermediate" },
    ],
  },
  {
    title: "Databases",
    icon: "HiCircleStack",
    skills: [
      { name: "MongoDB", level: 87, icon: "SiMongodb", experience: "Advanced" },
      { name: "PostgreSQL", level: 82, icon: "SiPostgresql", experience: "Advanced" },
      { name: "MySQL", level: 80, icon: "SiMysql", experience: "Advanced" },
      { name: "Firebase", level: 85, icon: "SiFirebase", experience: "Advanced" },
      { name: "Redis", level: 72, icon: "SiRedis", experience: "Intermediate" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "HiCpuChip",
    skills: [
      { name: "TensorFlow", level: 80, icon: "SiTensorflow", experience: "Intermediate" },
      { name: "PyTorch", level: 78, icon: "SiPytorch", experience: "Intermediate" },
      { name: "Pandas", level: 88, icon: "SiPandas", experience: "Advanced" },
      { name: "NumPy", level: 85, icon: "SiNumpy", experience: "Advanced" },
      { name: "Scikit-learn", level: 82, icon: "SiScikitlearn", experience: "Advanced" },
      { name: "OpenAI APIs", level: 85, icon: "SiOpenai", experience: "Advanced" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "HiCloud",
    skills: [
      { name: "AWS", level: 78, icon: "SiAmazonwebservices", experience: "Intermediate" },
      { name: "Docker", level: 80, icon: "SiDocker", experience: "Intermediate" },
      { name: "Kubernetes", level: 70, icon: "SiKubernetes", experience: "Learning" },
      { name: "Vercel", level: 90, icon: "SiVercel", experience: "Advanced" },
      { name: "GitHub Actions", level: 82, icon: "SiGithubactions", experience: "Advanced" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "HiWrenchScrewdriver",
    skills: [
      { name: "Git", level: 92, icon: "SiGit", experience: "Advanced" },
      { name: "VS Code", level: 95, icon: "SiVisualstudiocode", experience: "Expert" },
      { name: "Figma", level: 78, icon: "SiFigma", experience: "Intermediate" },
      { name: "Postman", level: 85, icon: "SiPostman", experience: "Advanced" },
      { name: "Linux", level: 80, icon: "SiLinux", experience: "Intermediate" },
    ],
  },
];

export interface TimelineEntry {
  id: string;
  type: "education" | "internship" | "project" | "certification" | "achievement";
  title: string;
  organization: string;
  period: string;
  description: string;
  tags: string[];
  icon: string;
}

export const timeline: TimelineEntry[] = [
  {
    id: "edu-btech",
    type: "education",
    title: "B.Tech in Information Technology",
    organization: "University",
    period: "2021 — 2025",
    description:
      "Pursuing Bachelor of Technology in Information Technology with focus on software engineering, AI/ML, and distributed systems. Actively building projects and participating in hackathons.",
    tags: ["Computer Science", "AI/ML", "System Design"],
    icon: "HiAcademicCap",
  },
  {
    id: "intern-swe",
    type: "internship",
    title: "Software Engineering Intern",
    organization: "Tech Company",
    period: "Summer 2024",
    description:
      "Built production-grade microservices handling 10K+ requests/day. Implemented CI/CD pipelines and contributed to core platform APIs used by millions of users.",
    tags: ["Node.js", "AWS", "Microservices", "CI/CD"],
    icon: "HiBriefcase",
  },
  {
    id: "proj-medical-ai",
    type: "project",
    title: "Medical AI Diagnosis Platform",
    organization: "Personal Project",
    period: "2024",
    description:
      "Designed and built an AI-powered medical diagnosis assistant using deep learning models. Achieved 94% accuracy on test datasets for preliminary symptom analysis.",
    tags: ["Python", "TensorFlow", "React", "FastAPI"],
    icon: "HiBeaker",
  },
  {
    id: "cert-aws",
    type: "certification",
    title: "AWS Cloud Practitioner",
    organization: "Amazon Web Services",
    period: "2024",
    description:
      "Certified in AWS cloud fundamentals including compute, storage, networking, security, and architectural best practices for scalable applications.",
    tags: ["AWS", "Cloud", "Architecture"],
    icon: "HiDocumentCheck",
  },
  {
    id: "hack-winner",
    type: "achievement",
    title: "National Hackathon Finalist",
    organization: "Major Tech Hackathon",
    period: "2023",
    description:
      "Led a team of 4 to build a real-time disaster response platform in 36 hours. Reached the national finals competing against 500+ teams.",
    tags: ["Leadership", "React", "Node.js", "Real-time"],
    icon: "HiTrophy",
  },
  {
    id: "intern-fullstack",
    type: "internship",
    title: "Full Stack Developer Intern",
    organization: "Startup",
    period: "Summer 2023",
    description:
      "Developed end-to-end features for a B2B SaaS platform. Reduced page load times by 40% through optimization and implemented real-time collaboration features.",
    tags: ["React", "PostgreSQL", "WebSocket", "Redis"],
    icon: "HiBriefcase",
  },
];

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  challenges: string;
  lessons: string;
  category: string;
  gradient: string;
  github: string;
  liveDemo: string;
  metrics: string;
}

export const projects: Project[] = [
  {
    id: "job-portal",
    title: "Intelligent Job Portal",
    tagline: "AI-powered job matching platform",
    description:
      "A full-stack job portal with AI-driven resume parsing, intelligent job matching, and real-time notifications. Built to connect talent with opportunity at scale.",
    problem:
      "Traditional job portals rely on keyword matching, leading to poor matches and frustration for both recruiters and candidates.",
    solution:
      "Built an NLP-based matching engine that understands context, skills, and experience levels to deliver highly relevant job recommendations.",
    features: [
      "AI-powered resume parsing and skill extraction",
      "Intelligent job-candidate matching with 85% accuracy",
      "Real-time notification system",
      "Advanced search with filters and saved preferences",
      "Analytics dashboard for recruiters",
      "Role-based access control",
    ],
    techStack: ["React", "Node.js", "MongoDB", "Python", "TensorFlow", "Redis", "AWS"],
    challenges:
      "Building an accurate NLP pipeline that could handle diverse resume formats while maintaining sub-second response times for matching queries.",
    lessons:
      "Learned the importance of data quality in ML systems and the value of iterative model improvement based on user feedback.",
    category: "Full Stack",
    gradient: "from-blue-500 to-cyan-500",
    github: "https://github.com/lalbabuyadav/job-portal",
    liveDemo: "#",
    metrics: "10K+ job postings processed",
  },
  {
    id: "medical-ai",
    title: "Medical AI Platform",
    tagline: "AI-assisted diagnostic tool for healthcare",
    description:
      "A comprehensive medical AI platform that assists healthcare providers with preliminary diagnosis, patient triage, and medical image analysis.",
    problem:
      "Healthcare systems in underserved regions lack access to specialist diagnostic capabilities, leading to delayed or missed diagnoses.",
    solution:
      "Developed deep learning models for symptom analysis and medical image classification, wrapped in an intuitive interface for healthcare workers.",
    features: [
      "Symptom-based preliminary diagnosis engine",
      "Medical image analysis with 94% accuracy",
      "Patient history management",
      "Secure HIPAA-compliant data handling",
      "Multi-language support",
      "Real-time consultation features",
    ],
    techStack: ["Python", "TensorFlow", "FastAPI", "React", "PostgreSQL", "Docker", "AWS"],
    challenges:
      "Ensuring model reliability for medical use cases while maintaining strict data privacy standards and handling edge cases in diagnosis.",
    lessons:
      "AI in healthcare requires extreme rigor in testing and validation. Learned to build systems with proper guardrails and human oversight.",
    category: "AI/ML",
    gradient: "from-purple-500 to-pink-500",
    github: "https://github.com/lalbabuyadav/medical-ai",
    liveDemo: "#",
    metrics: "94% diagnostic accuracy",
  },
  {
    id: "travel-platform",
    title: "Smart Travel Platform",
    tagline: "Personalized travel planning with AI",
    description:
      "An AI-powered travel platform that creates personalized itineraries, finds optimal routes, and provides real-time travel recommendations.",
    problem:
      "Planning travel is time-consuming and fragmented across multiple platforms, leading to suboptimal experiences and wasted time.",
    solution:
      "Built an integrated platform that uses AI to understand preferences, optimize routes, and provide curated, personalized travel experiences.",
    features: [
      "AI-generated personalized itineraries",
      "Real-time price tracking and alerts",
      "Interactive map-based planning",
      "Social sharing and collaborative trips",
      "Weather-aware recommendations",
      "Budget optimization engine",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "OpenAI API", "Google Maps API"],
    challenges:
      "Integrating multiple third-party APIs with different rate limits and data formats while maintaining a seamless user experience.",
    lessons:
      "The importance of API abstraction layers and graceful degradation when external services are unavailable.",
    category: "Full Stack",
    gradient: "from-emerald-500 to-teal-500",
    github: "https://github.com/lalbabuyadav/travel-platform",
    liveDemo: "#",
    metrics: "500+ itineraries generated",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    tagline: "Scalable marketplace with real-time inventory",
    description:
      "A high-performance e-commerce platform with real-time inventory management, payment processing, and analytics dashboards.",
    problem:
      "Small businesses struggle with expensive, complex e-commerce solutions that don't scale with their growth.",
    solution:
      "Built a modular, scalable marketplace platform with plug-and-play features that grow with the business.",
    features: [
      "Real-time inventory tracking",
      "Secure payment gateway integration",
      "Dynamic pricing engine",
      "Advanced analytics dashboard",
      "Multi-vendor support",
      "Automated order processing",
    ],
    techStack: ["React", "Spring Boot", "PostgreSQL", "Redis", "Stripe", "Docker", "Kubernetes"],
    challenges:
      "Handling concurrent inventory updates without race conditions while maintaining data consistency across distributed services.",
    lessons:
      "Deep understanding of distributed systems, eventual consistency, and the importance of idempotent operations.",
    category: "Full Stack",
    gradient: "from-orange-500 to-red-500",
    github: "https://github.com/lalbabuyadav/ecommerce",
    liveDemo: "#",
    metrics: "1000+ concurrent users supported",
  },
  {
    id: "ai-systems",
    title: "AI Automation Suite",
    tagline: "Enterprise AI workflow automation",
    description:
      "A suite of AI-powered tools for automating repetitive business processes including document processing, data extraction, and intelligent routing.",
    problem:
      "Enterprises spend millions of hours annually on repetitive data processing tasks that are error-prone and slow.",
    solution:
      "Created modular AI agents that automate document processing, extract structured data, and intelligently route workflows.",
    features: [
      "Intelligent document classification",
      "OCR with 98% accuracy",
      "Automated data extraction and validation",
      "Smart workflow routing",
      "Custom AI agent builder",
      "Integration APIs for enterprise systems",
    ],
    techStack: ["Python", "PyTorch", "FastAPI", "React", "MongoDB", "RabbitMQ", "Docker"],
    challenges:
      "Building reliable AI agents that handle edge cases gracefully and integrate seamlessly with legacy enterprise systems.",
    lessons:
      "The gap between AI research and production AI is massive. Learned to build robust, monitored AI systems with proper fallback mechanisms.",
    category: "AI/ML",
    gradient: "from-violet-500 to-purple-500",
    github: "https://github.com/lalbabuyadav/ai-automation",
    liveDemo: "#",
    metrics: "50K+ documents processed",
  },
  {
    id: "automation-tools",
    title: "DevOps Automation Toolkit",
    tagline: "Infrastructure as code made simple",
    description:
      "A collection of automation tools for CI/CD pipelines, infrastructure provisioning, monitoring, and deployment orchestration.",
    problem:
      "Setting up and maintaining DevOps pipelines is complex and requires deep expertise that many teams lack.",
    solution:
      "Built an opinionated toolkit with sensible defaults that automates common DevOps patterns with minimal configuration.",
    features: [
      "One-click CI/CD pipeline generation",
      "Infrastructure as Code templates",
      "Automated security scanning",
      "Performance monitoring dashboards",
      "Rollback automation",
      "Multi-cloud deployment support",
    ],
    techStack: ["Python", "Bash", "Docker", "Kubernetes", "GitHub Actions", "Terraform", "AWS"],
    challenges:
      "Supporting diverse cloud providers and infrastructure configurations while maintaining a simple, unified interface.",
    lessons:
      "Great developer tools abstract complexity without hiding it. Users need escape hatches when defaults don't fit.",
    category: "DevOps",
    gradient: "from-amber-500 to-yellow-500",
    github: "https://github.com/lalbabuyadav/devops-toolkit",
    liveDemo: "#",
    metrics: "20+ automated pipelines",
  },
];

export const achievements = [
  {
    title: "National Hackathon Finalist",
    description: "Led a team to the national finals, competing against 500+ teams",
    category: "Hackathon",
    icon: "HiTrophy",
    year: "2023",
  },
  {
    title: "AWS Cloud Practitioner",
    description: "Certified in AWS cloud fundamentals and architectural best practices",
    category: "Certification",
    icon: "HiDocumentCheck",
    year: "2024",
  },
  {
    title: "Open Source Contributor",
    description: "Active contributor to multiple open-source projects with 50+ merged PRs",
    category: "Open Source",
    icon: "HiCodeBracket",
    year: "2023–Present",
  },
  {
    title: "Technical Blog Writer",
    description: "Published 20+ technical articles on AI, system design, and engineering",
    category: "Leadership",
    icon: "HiPencilSquare",
    year: "2023–Present",
  },
  {
    title: "Dean's List",
    description: "Consistently maintained top academic performance in the engineering program",
    category: "Academic",
    icon: "HiAcademicCap",
    year: "2021–2025",
  },
  {
    title: "Competitive Programming",
    description: "Solved 500+ problems across LeetCode, Codeforces, and HackerRank",
    category: "Competition",
    icon: "HiCommandLine",
    year: "2022–Present",
  },
];

export const blogPosts = [
  {
    id: "system-design-at-scale",
    title: "System Design at Scale: Lessons from Building Real Products",
    excerpt:
      "What I learned about designing systems that handle millions of requests while staying maintainable and cost-effective.",
    category: "System Design",
    readTime: "8 min read",
    date: "2024-12-15",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: "future-of-ai-engineering",
    title: "The Future of AI Engineering: Beyond ChatGPT",
    excerpt:
      "AI engineering is evolving rapidly. Here's where I think the field is heading and what skills will matter most.",
    category: "AI",
    readTime: "6 min read",
    date: "2024-11-20",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "building-in-public",
    title: "Building in Public: Why Transparency Accelerates Growth",
    excerpt:
      "How sharing my engineering journey publicly has opened doors I never expected and accelerated my learning.",
    category: "Entrepreneurship",
    readTime: "5 min read",
    date: "2024-10-05",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "react-performance",
    title: "React Performance Optimization: A Practical Guide",
    excerpt:
      "Concrete strategies for making React applications faster, from rendering optimizations to bundle size reduction.",
    category: "Programming",
    readTime: "10 min read",
    date: "2024-09-18",
    gradient: "from-orange-500/20 to-red-500/20",
  },
  {
    id: "startup-engineering",
    title: "Engineering for Startups: Move Fast Without Breaking Things",
    excerpt:
      "How to balance speed and quality in early-stage startups. A framework for making smart engineering trade-offs.",
    category: "Startups",
    readTime: "7 min read",
    date: "2024-08-22",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    id: "productivity-systems",
    title: "My Productivity System as a Software Engineer",
    excerpt:
      "The tools, habits, and mental models I use to stay productive, focused, and continuously learning.",
    category: "Productivity",
    readTime: "6 min read",
    date: "2024-07-10",
    gradient: "from-violet-500/20 to-indigo-500/20",
  },
];

export const testimonials = [
  {
    name: "Ankit Sharma",
    role: "Engineering Manager",
    company: "Tech Startup",
    quote:
      "Lalbabu is one of the most driven engineers I've worked with. His ability to take a vague problem statement and turn it into a well-architected solution is remarkable.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Product Designer",
    company: "Design Agency",
    quote:
      "Working with Lalbabu was a fantastic experience. He bridges the gap between design and engineering effortlessly, always thinking about the user experience.",
    rating: 5,
  },
  {
    name: "Rahul Kumar",
    role: "CTO",
    company: "SaaS Company",
    quote:
      "Lalbabu's technical depth combined with his product thinking makes him stand out. He doesn't just build features — he solves problems.",
    rating: 5,
  },
  {
    name: "Sneha Verma",
    role: "Senior Developer",
    company: "Tech Corp",
    quote:
      "His code quality and attention to detail are exceptional. Every pull request from Lalbabu is a learning opportunity for the team.",
    rating: 5,
  },
];

export const statistics = [
  { label: "Projects Built", value: 30, suffix: "+", icon: "HiRocketLaunch" },
  { label: "GitHub Commits", value: 500, suffix: "+", icon: "HiCodeBracket" },
  { label: "Repositories", value: 40, suffix: "+", icon: "HiFolderOpen" },
  { label: "Lines of Code", value: 100, suffix: "K+", icon: "HiCommandLine" },
  { label: "Hours Learning", value: 2000, suffix: "+", icon: "HiClock" },
  { label: "Problems Solved", value: 500, suffix: "+", icon: "HiPuzzlePiece" },
  { label: "Cups of Coffee", value: 1500, suffix: "+", icon: "HiFire" },
];

export const githubData = {
  username: "lalbabuyadav",
  avatarUrl: "",
  bio: "Building technology that matters",
  publicRepos: 42,
  followers: 120,
  following: 85,
  totalStars: 230,
  contributions: 547,
  languages: [
    { name: "TypeScript", percentage: 32, color: "#3178c6" },
    { name: "Python", percentage: 28, color: "#3572A5" },
    { name: "JavaScript", percentage: 20, color: "#f1e05a" },
    { name: "Java", percentage: 12, color: "#b07219" },
    { name: "Other", percentage: 8, color: "#6b7280" },
  ],
  pinnedRepos: [
    {
      name: "medical-ai-platform",
      description: "AI-powered diagnostic assistant for healthcare providers",
      language: "Python",
      languageColor: "#3572A5",
      stars: 45,
      forks: 12,
    },
    {
      name: "job-portal",
      description: "Intelligent job matching platform with NLP-based resume parsing",
      language: "TypeScript",
      languageColor: "#3178c6",
      stars: 38,
      forks: 8,
    },
    {
      name: "smart-travel",
      description: "AI-powered personalized travel planning platform",
      language: "TypeScript",
      languageColor: "#3178c6",
      stars: 32,
      forks: 6,
    },
    {
      name: "devops-toolkit",
      description: "Opinionated automation toolkit for CI/CD and infrastructure",
      language: "Python",
      languageColor: "#3572A5",
      stars: 28,
      forks: 5,
    },
    {
      name: "ai-automation-suite",
      description: "Enterprise AI workflow automation with modular agents",
      language: "Python",
      languageColor: "#3572A5",
      stars: 52,
      forks: 15,
    },
    {
      name: "ecommerce-platform",
      description: "Scalable marketplace with real-time inventory management",
      language: "Java",
      languageColor: "#b07219",
      stars: 35,
      forks: 9,
    },
  ],
  // Mock contribution data for the heatmap (52 weeks x 7 days)
  contributionWeeks: Array.from({ length: 52 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  ),
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Blog", href: "#blog" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const techStackOrbit = {
  center: { name: "Lalbabu", icon: "HiUser" },
  rings: [
    {
      radius: 1,
      speed: 30,
      items: [
        { name: "React", icon: "SiReact", color: "#61DAFB" },
        { name: "Python", icon: "SiPython", color: "#3776AB" },
        { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
        { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
      ],
    },
    {
      radius: 2,
      speed: 45,
      items: [
        { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
        { name: "TensorFlow", icon: "SiTensorflow", color: "#FF6F00" },
        { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
        { name: "Docker", icon: "SiDocker", color: "#2496ED" },
        { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
        { name: "AWS", icon: "SiAmazonwebservices", color: "#FF9900" },
      ],
    },
    {
      radius: 3,
      speed: 60,
      items: [
        { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
        { name: "Redis", icon: "SiRedis", color: "#DC382D" },
        { name: "GraphQL", icon: "SiGraphql", color: "#E10098" },
        { name: "PyTorch", icon: "SiPytorch", color: "#EE4C2C" },
        { name: "Kubernetes", icon: "SiKubernetes", color: "#326CE5" },
        { name: "Git", icon: "SiGit", color: "#F05032" },
        { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
        { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
      ],
    },
  ],
};

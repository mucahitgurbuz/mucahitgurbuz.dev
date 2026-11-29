export const SITE_CONFIG = {
  name: "Mücahit Gürbüz",
  title: "Principal Engineer",
  description:
    "Principal Engineer at Babbel Labs — the AI-first company under Babbel Group building cutting-edge language learning apps — based in Berlin. 10+ years of expertise in React, TypeScript, and modern web technologies, and founder of Aida Yazılım, an AI studio behind products like HitTheRoad, live on the App Store, Olifant, a family organizer, Giraf, a parenting app for ages 1 to 6, and Junto, a group card app. Passionate about AI transformation and enhancing team collaboration through knowledge-sharing.",
  url: "https://mucahitgurbuz.dev",
  email: "mucahitgurbuz@gmail.com",
  phone: "+49 176 8325 8742",
  location: "Berlin, Germany",
  avatar: "https://avatars.githubusercontent.com/u/22075688?v=4",
  cutout: "/mucahit-cutout.png",
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/mucahit/",
  github: "https://github.com/mucahitgurbuz",
  twitter: "https://twitter.com/Sosyal_Muhendis",
  youtube: "https://www.youtube.com/channel/UCluTALxegRMqQQV6RbTaFOg",
  googleScholar:
    "https://scholar.google.com/citations?user=hKuAWcsAAAAJ&hl=en",
};

export const SKILLS = {
  languages: ["TypeScript", "JavaScript", "SQL", "Python", "MATLAB"],
  frontend: ["React", "Next.js", "Redux", "Tailwind CSS", "Framer Motion"],
  backend: ["Node.js", "Express", "MySQL", "PostgreSQL"],
  testing: ["Jest", "Enzyme", "Cypress", "React Testing Library"],
  tools: ["Git", "Docker", "CI/CD", "Vercel", "AWS"],
  methodologies: ["Agile", "Scrum", "TDD", "Code Review"],
  ai: ["AI Tools", "Agentic Coding", "LLM Integration", "Prompt Engineering"],
};

export const EXPERIENCE = [
  {
    title: "Principal Engineer",
    company: "Babbel Labs",
    location: "Berlin, Germany",
    period: "Jul 2026 - Present",
    description:
      "Principal Engineer at Babbel Labs, the AI-first company under Babbel Group building cutting-edge language learning apps. Setting technical direction across products and driving AI-first engineering from prototype to production.",
    technologies: ["React", "TypeScript", "Node.js", "LLM / RAG", "AI"],
    highlights: [
      "Technical direction for AI-first language learning products",
      "AI-first engineering from prototype to production",
      "Cross-team architecture and standards",
      "Mentoring and knowledge-sharing across engineering",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "Babbel",
    location: "Berlin, Germany",
    period: "Nov 2021 - Jun 2026",
    description:
      "Led the Babbel app's core product development using React and TypeScript. Deployed across Android, iOS, and web platforms. Facilitated engineering-design communication and conducted AI-powered workflow sessions.",
    technologies: ["React", "TypeScript", "Kotlin", "Swift", "Node.js"],
    highlights: [
      "Led core product interface development",
      "Cross-platform deployment (Android, iOS, Web)",
      "AI tools integration for team workflows",
      "Weekly knowledge-sharing sessions",
    ],
  },
  {
    title: "Frontend Developer",
    company: "OPLOG",
    location: "Ankara, Turkey",
    period: "2020 - 2021",
    description:
      "Developed the frontend of a large-scale SaaS Warehouse Management System (WMS) in a scrum team.",
    technologies: [
      "TypeScript",
      "React",
      "Redux",
      "Jest",
      "Enzyme",
      "Cypress",
      "Styled System",
    ],
    highlights: [
      "Large-scale SaaS WMS development",
      "Atomic Design implementation",
      "End-to-end testing with Cypress",
    ],
  },
  {
    title: "Software Developer & Research Assistant",
    company: "METU",
    location: "Ankara, Turkey",
    period: "2018 - 2020",
    description:
      "Developed interactive modules using React/Angular.js for the department management system.",
    technologies: ["React", "Angular.js", "MATLAB"],
    highlights: [
      "Department management system modules",
      "Research on autonomous robotics",
      "Soil-tool interaction research",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "i4works",
    location: "Ankara, Turkey",
    period: "2017 - 2020",
    description:
      "Developed interactive web-tool for tsunami hazard mapping. Delivered to INGV, the biggest natural hazard research center in Europe.",
    technologies: ["React", "MobX", "Node.js", "Sequelize", "MySQL"],
    highlights: [
      "Tsunami hazard mapping tool",
      "Delivered to INGV (Italy)",
      "Complex data visualization",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Science",
    field: "Geotechnical Engineering",
    school: "Middle East Technical University",
    location: "Ankara, Turkey",
    period: "2016 - 2019",
    gpa: "3.71",
    courses: ["Algorithms and Data Structures", "Finite Element Analysis", "Autonomous Robotics"],
  },
  {
    degree: "Bachelor of Science",
    field: "Civil Engineering",
    school: "Middle East Technical University",
    location: "Ankara, Turkey",
    period: "2010 - 2016",
    gpa: "2.75",
  },
];

export const FEATURED_PROJECTS = [
  {
    name: "HitTheRoad",
    slug: "hittheroad",
    tagline: "Your AI Road Trip Planner",
    description:
      "Tell it where and when. It plans the route day by day, with scenic stops, food and places to stay, then rides along as your copilot. Live on the App Store and Google Play in 5 languages.",
    technologies: ["React Native", "Expo", "TypeScript", "Supabase", "LLM / RAG"],
    link: "https://gethittheroad.com",
    appStore:
      "https://apps.apple.com/us/app/hittheroad-ai-trip-planner/id6759530743",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.mucahitgurbuz.hittheroad",
    logo: "/hittheroad/logo.png",
    kind: "AI road trip planner",
    tint: "#22424f",
    screenshots: [
      "/hittheroad/screen-overview.png",
      "/hittheroad/screen-day.png",
      "/hittheroad/screen-live.png",
    ],
  },
  {
    name: "Olifant",
    slug: "olifant",
    tagline: "The Calm Family Organizer",
    description:
      "One shared space for the whole family: plans, lists, chat and documents. It reads school emails and turns them into plans once a parent says yes. Native iOS and Android apps plus a web app, in 4 languages.",
    technologies: ["SwiftUI", "Jetpack Compose", "React", "Supabase", "PowerSync", "LLM"],
    link: "https://olifant.family",
    webApp: "https://app.olifant.family",
    appStore:
      "https://apps.apple.com/app/apple-store/id6819277133?pt=128534864&ct=mucahitgurbuz-dev&mt=8",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.mucahitgurbuz.olifant",
    logo: "/olifant/logo.png",
    kind: "Family organizer",
    tint: "#2f5d7c",
    screenshots: [
      "/olifant/screen-today.png",
      "/olifant/screen-inbox.png",
      "/olifant/screen-plan.png",
    ],
  },
  {
    name: "Giraf",
    slug: "giraf",
    tagline: "Know What to Do With Your Child Today",
    description:
      "For parents of kids aged 1 to 6. It knows each child and suggests what to play, teach, read or say right now, writes bedtime stories with your child as the hero, and keeps a journal of height, firsts and funny quotes. Live on the App Store and Google Play in 4 languages.",
    technologies: ["SwiftUI", "Supabase", "Edge Functions", "Vertex AI"],
    link: "https://giraf.family",
    appStore:
      "https://apps.apple.com/app/apple-store/id6835347916?pt=128534864&ct=mucahitgurbuz-dev&mt=8",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.mucahitgurbuz.giraf",
    logo: "/giraf/logo.png",
    kind: "Parenting app",
    tint: "#1f4d3a",
    screenshots: [
      "/giraf/screen-today.png",
      "/giraf/screen-story.png",
      "/giraf/screen-journal.png",
    ],
  },
  {
    name: "Junto",
    slug: "junto",
    tagline: "Many Voices. One Card.",
    description:
      "The group card for offices, schools and nurseries. One link, everyone writes a message or adds a photo with no sign-up, and the card opens like an envelope on the day. Can be printed as a hardcover book. Web app in 4 languages.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "LLM"],
    link: "https://junto.cards",
    logo: "/junto/logo.png",
    kind: "Group card app",
    tint: "#2b3576",
    screenshots: ["/junto/screen-home.png", "/junto/screen-card.png", "/junto/screen-pricing.png"],
  },
  {
    name: "Aida Yazılım",
    tagline: "AI Studio & Consultancy",
    description:
      "My AI studio. It helps companies adopt AI, from strategy to shipped product: from PorlandAI, a RAG assistant serving 1000+ employees across 36 departments, to consumer apps like HitTheRoad, Olifant, Giraf and Junto.",
    technologies: ["Next.js", "TypeScript", "RAG", "OpenAI", "Vercel"],
    link: "https://aidayazilim.com",
    monogram: "a",
  },
];

type FeaturedProject = (typeof FEATURED_PROJECTS)[number];

// The featured projects that are apps with screens to show.
export const APPS = FEATURED_PROJECTS.filter(
  (
    project,
  ): project is FeaturedProject & {
    slug: string;
    logo: string;
    tint: string;
    screenshots: string[];
  } => Boolean(project.slug && project.logo && project.tint && project.screenshots),
);

export const PROJECTS = [
  {
    name: "UNO Scoreboard",
    description:
      "A free online scoreboard for four-player UNO, in four languages. Tap the cards left in a hand and it adds them up. Plain HTML, CSS and JavaScript, installable as a web app.",
    technologies: ["HTML", "CSS", "JavaScript", "PWA"],
    link: "https://mucahitgurbuz.github.io/uno-puan-masasi/",
    github: "https://github.com/mucahitgurbuz/uno-puan-masasi",
  },
  {
    name: "Babbel App",
    description:
      "Language learning application with 10M+ users. Led core product frontend development.",
    technologies: ["React", "TypeScript", "iOS", "Android"],
    link: "https://www.babbel.com",
  },
  {
    name: "Maestro WMS",
    description:
      "Large-scale SaaS Warehouse Management System for logistics operations.",
    technologies: ["TypeScript", "React", "Redux", "Cypress"],
  },
  {
    name: "TSUMAPS-NEAM",
    description:
      "Interactive web-tool for tsunami hazard mapping. EU-funded project delivered to INGV.",
    technologies: ["React", "MobX", "Node.js", "MySQL"],
    link: "http://www.tsumaps-neam.eu",
  },
  {
    name: "Saha Gözü",
    description:
      "Web platform for construction field inspection using automated UAV flights and 2D-3D model generation.",
    technologies: ["React", "WebGL", "Node.js"],
    link: "https://www.sahagozu.com",
  },
];

export const HOBBIES = [
  {
    name: "Video Production",
    description: "Professional video editing and direction. Director certificate holder.",
  },
  {
    name: "Music Production",
    description: "Creating and mixing music as a creative outlet.",
  },
  {
    name: "Travelling",
    description: "Exploring new cultures and places around the world.",
  },
  {
    name: "Camping",
    description: "Connecting with nature and outdoor adventures.",
  },
];

export const NAV_ITEMS = [
  { name: "Work", href: "/experience" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];


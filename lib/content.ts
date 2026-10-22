// All copy and data. Components stay presentational.

export const site = {
  name: "Saif Chekili",
  email: "chkilisaif776@gmail.com",
  linkedin: "https://www.linkedin.com/in/chekili-saif-114234257/",
  github: "https://github.com/ChkiliSaif741",
  status: "Open to PFE internships — Dec 2026",
};

export const hero = {
  eyebrow: "Software engineer — Tunis → Anywhere",
  headline: "I build mobile & web products that think for themselves.",
  sub: "Mobile · Full-stack · AI & Automation",
};

export const stats = [
  { prefix: "#", value: 1, suffix: "", label: "1st prize — Bal des Projets 2026", sub: "XORA · Mobile IS track · + 4th at the incubation competition" },
  { prefix: "Top ", value: 5, suffix: "", label: "ESPRIT students selected", sub: "Erasmus+ FutureMakers · Nice, July 2026" },
  { prefix: "", value: 14, suffix: "+", label: "Projects shipped", sub: "Mobile, web, AI, AR & hardware" },
];

export const marquee = [
  "Flutter", "Kotlin", "SwiftUI", "React Native", "Next.js", "NestJS", "Go", "Docker",
  "n8n", "Make", "RAG", "LLM agents", "PostgreSQL", "MongoDB",
];

export const mission = {
  statement: "Software should do the repetitive work — so people can do the meaningful work.",
  sub: "I build apps where AI and automation actually change someone's day.",
  accent: ["AI", "automation"],
};

export const pillars = [
  {
    title: "Mobile",
    promise: "Native feel, on every platform.",
    body: "Cross-platform and native apps, from pixel to platform API: background services, accessibility APIs, home-screen widgets, device sensors.",
    stack: ["Flutter", "Kotlin / Jetpack Compose", "Swift / SwiftUI", "React Native (Expo)", "Riverpod", "MVVM", "Clean Architecture"],
    proof: ["MOVIQ", "MacRemote", "Handscroll", "Computer-vision game bot (internship)"],
  },
  {
    title: "Full-stack web",
    promise: "From interface to infrastructure.",
    body: "Next.js front-ends, NestJS & Go back-ends, real-time APIs — shipped with Docker, Nginx and CI/CD to real servers.",
    stack: ["Next.js", "React", "TypeScript", "NestJS", "Go (Gin)", "PostgreSQL", "MongoDB", "WebSocket", "Docker", "GitHub Actions"],
    proof: ["XORA", "TILI", "ThirdEye"],
  },
  {
    title: "AI & Automation",
    promise: "Software that does the work.",
    body: "LLM integration, RAG over vector databases, AI agents and n8n / Make workflows wired into real products.",
    stack: ["n8n", "Make", "LLM APIs (Gemini, Gemma)", "RAG", "Vector DB", "AI agents", "Computer vision", "Web scraping"],
    proof: ["XORA n8n assistant", "JobPilot", "n8n AI agent (internship)"],
  },
];

export const story = {
  photo: "img/story",
  photoAlt: "Saif Chekili talking with participants during a FutureMakers workshop in Nice",
  headline: "From Kélibia to the world stage.",
  paragraphs: [
    "I grew up in Kélibia, a small coastal town in Tunisia, taking things apart to see how they worked. At ESPRIT that curiosity became engineering — and I finished **first in my class three years out of four**.",
    "I learn fastest by shipping. Native apps for Android and iOS, platforms running in Docker on real servers, AI agents that read, decide and act. I reverse-engineered a mobile game to build a computer-vision bot, delivered a full platform in **42 hours** at a hackathon, and took **XORA** from idea to first prize at Bal des Projets 2026.",
    "In July 2026 I was one of **five ESPRIT students selected** for Erasmus+ FutureMakers in Nice — three weeks with 160+ young leaders from 26 countries. I gave a talk, led workshops, mentored, and came back a sharper communicator and a better teammate.",
    "Now I'm looking for my final challenge as a student: a **PFE internship** where I can build something that matters.",
  ],
  timeline: [
    { year: "2022", text: "ESPRIT engineering cycle" },
    { year: "2025", text: "Backend & AI internship · MOVIQ" },
    { year: "2026", text: "TILI at Maratech · Bal des Projets 1st prize · Mobile internship · FutureMakers Nice" },
    { year: "Dec 2026", text: "Your team?" },
  ],
  languages: ["Arabic — native", "English — C1", "French — B2", "Italian — A2"],
};

export type Moment = { stem: string; ratio: string; caption: string };

export const moments: Moment[] = [
  { stem: "moments/futuremakers-workshop", ratio: "4 / 3", caption: "Nice · Jul 2026 — Presenting our design-thinking map" },
  { stem: "moments/futuremakers-stage", ratio: "4 / 3", caption: "Nice · Jul 2026 — Representing Tunisia on day one" },
  { stem: "moments/futuremakers-cohort", ratio: "3 / 2", caption: "Nice · Jul 2026 — 160+ FutureMakers, 26 countries" },
  { stem: "moments/futuremakers-flags", ratio: "4 / 3", caption: "Nice · Jul 2026 — One cohort, many flags" },
  { stem: "moments/futuremakers-certificate", ratio: "8 / 5", caption: "Nice · Jul 2026 — Erasmus+ certificate, 3 ECTS" },
  { stem: "moments/bdp-booth", ratio: "4 / 3", caption: "ESPRIT · Jun 2026 — The XORA booth" },
  { stem: "moments/bdp-prize", ratio: "3 / 2", caption: "ESPRIT · Jun 2026 — Team Fantastic4, 1st prize" },
  { stem: "moments/bdp-certificate", ratio: "3 / 2", caption: "ESPRIT · Jun 2026 — Premier Prix, Bal des Projets" },
];

export const experience = [
  {
    company: "Internship 2026",
    role: "Mobile Developer Intern",
    period: "Summer 2026",
    text: "Built a computer-vision game bot end to end: a Flutter app, native Android services, the accessibility API and home-screen widgets, and a Go (Gin) backend with REST + WebSocket on PostgreSQL. Reverse-engineered the target with Burp Suite and Frida.",
  },
  {
    company: "Internship 2025",
    role: "Mobile Developer Intern",
    period: "Remote · Jul–Aug 2025",
    text: "Built and tested NestJS REST APIs on PostgreSQL, documented in Swagger for the Flutter team, and an AI agent in n8n that processes incoming requests and adapts to user data.",
  },
  {
    company: "Maratech — TILI",
    role: "Hackathon team of 3",
    period: "42 hours · Feb 2026",
    text: "Delivered an internal management platform for the Tunisia Inclusive Labor Institute: roles, documents, projects, AI meeting summaries, a full accessibility suite, and four languages including Tunisian Arabic.",
  },
];

export const promises = ["End-to-end ownership", "Ships to production", "Adapts as requirements change"];

export type Project = {
  slug: string;
  name: string;
  year: string;
  role: string;
  oneLiner: string;
  description: string;
  features: string[];
  tags: string[];
  status?: string;
  frame: "browser" | "phone";
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "xora",
    name: "XORA",
    year: "2026",
    role: "Web lead · architecture · deployment",
    oneLiner: "AI × blockchain × automation. 1st prize, Bal des Projets 2026.",
    description:
      "Web3 is powerful and hard to use. XORA puts 20+ AI-powered tools in one platform: describe what you need and it generates the n8n workflow, the smart contract or the NFT, then audits it. I built the Next.js web platform, helped design the architecture, and took it to production in Docker on an OVH VPS with a GitHub Actions pipeline.",
    features: [
      "Visual-to-workflow: complete n8n workflows from a sketch or image",
      "Automation copilot that builds, versions and analyses workflows",
      "Workflow vulnerability detector and RAG over a vector database",
      "Smart-contract generation with direct deployment, NFT minting, cross-chain migration",
      "Real-time trading assistant",
    ],
    tags: ["Next.js", "Flutter", "NestJS", "MongoDB", "n8n", "RAG", "Hedera", "Docker"],
    frame: "browser",
  },
  {
    slug: "moviq",
    name: "MOVIQ",
    year: "2025–26",
    role: "Native mobile · Figma · architecture",
    oneLiner: "Native movie app with a “What If” story mode and AI character chat.",
    description:
      "Built in two months by a team of three: a native Android (Jetpack Compose) and iOS (SwiftUI) app that turns movie discovery into something interactive. Mood-based recommendations, chat with characters in their own voice, and a Quote Finder powered by n8n that scrapes several sources and re-ranks results with AI.",
    features: [
      "“What If” mode: choose-your-path AI storylines",
      "Character chat with AI-generated voices",
      "n8n Quote Finder, visual & audio movie recognition",
      "Globe explorer, swipe roulette, real-time multiplayer games via QR code",
    ],
    tags: ["Kotlin", "Jetpack Compose", "SwiftUI", "NestJS", "MongoDB", "n8n", "Gemini"],
    frame: "phone",
  },
  {
    slug: "tili",
    name: "TILI",
    year: "2026",
    role: "Full-stack · hackathon team of 3",
    oneLiner: "Accessible internal platform for a social-impact institute, built in 42 hours.",
    description:
      "The Tunisia Inclusive Labor Institute had documents everywhere and no project visibility. In 42 hours at Maratech we shipped one place for documents, meetings and projects — with an AI assistant that edits projects from chat, AI meeting summaries, and accessibility built in from the first commit.",
    features: [
      "TILIBOT: AI assistant for CRUD on projects and tasks",
      "Meeting transcription and AI summaries",
      "Dyslexia-friendly typography, colour-blindness filters, text-to-speech, keyboard shortcuts",
      "English, French, Arabic and Tunisian Arabic",
    ],
    tags: ["Next.js", "NestJS", "MongoDB", "LLM", "a11y"],
    frame: "browser",
  },
  {
    slug: "jobpilot",
    name: "JobPilot",
    year: "",
    role: "Solo · personal project",
    oneLiner: "Filters internship emails, scores the fit, pushes the matches.",
    description:
      "Internship offers arrive by the dozen and most don't fit. JobPilot reads the offer emails, has an LLM score each one against my profile, and sends a push notification only for the matches worth applying to.",
    features: ["Automatic email parsing with n8n and Make", "LLM compatibility score per offer", "Push notifications with Firebase Cloud Messaging"],
    tags: ["Flutter", "Supabase", "n8n", "Make", "LLM", "FCM"],
    frame: "phone",
  },
  {
    slug: "soulspark",
    name: "SoulSpark",
    year: "2026",
    role: "Team of 5 · full-stack",
    oneLiner: "AR game you steer with your phone's gyroscope, compass and light sensor.",
    description:
      "Scan your room, and SoulSpark builds a simplified 3D level inside it. You guide an energy orb to collect fragments and reach the exit by tilting, turning and shading your phone — every sensor is a game mechanic.",
    features: ["AR room scan → generated level", "Gyroscope, magnetometer and ambient-light controls, plus voice commands", "NestJS proxy backend with LLM / TTS, Dockerised"],
    tags: ["Unity 6", "C#", "AR", "Android sensors", "NestJS"],
    status: "In progress",
    frame: "phone",
  },
  {
    slug: "handscroll",
    name: "Handscroll",
    year: "",
    role: "Solo · personal project",
    oneLiner: "Scroll your screen with a hand gesture — no touching.",
    description: "Hands busy or dirty? Handscroll watches the camera, detects hand gestures with computer vision and scrolls the screen for you.",
    features: ["Real-time hand-gesture detection", "Hands-free scrolling"],
    tags: ["Flutter", "Computer vision"],
    frame: "phone",
  },
  {
    slug: "macremote",
    name: "MacRemote",
    year: "",
    role: "Solo · personal project",
    oneLiner: "Scan a QR code, then control your Mac from your phone.",
    description: "A React Native (Expo) app on the phone, Swift on the Mac. Scan the QR code shown on the Mac and the phone becomes its remote.",
    features: ["QR-code pairing between phone and Mac", "Remote control from the mobile app", "Swift on the macOS side"],
    tags: ["React Native", "Expo", "Swift"],
    frame: "phone",
  },
];

export const contact = {
  lines: ["Let's build", "together."],
  sub: "Open to PFE / end-of-studies internships from December 2026 — mobile, full-stack or AI. Tunisia, France, or remote.",
};

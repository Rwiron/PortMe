import { Experience, Project, Skill } from "./types";

export const PROFILE = {
  name: "Wiron",
  title: "Senior Creative Technologist & AI Engineer",
  tagline: "Building the bridge between human creativity and artificial intelligence.",
  about: "I am a passionate Full Stack Developer specializing in integrating Generative AI into web applications. With 5+ years of experience in React ecosystem and Python backend, I focus on creating intuitive, high-performance user interfaces that solve real-world problems.",
  email: "wiron.dev@example.com",
  location: "San Francisco, CA",
  social: {
    github: "github.com/wiron",
    linkedin: "linkedin.com/in/wiron",
    twitter: "twitter.com/wiron_ai"
  }
};

export const SKILLS: Skill[] = [
  { name: "React / Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Frontend" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Python / FastAPI", level: 80, category: "Backend" },
  { name: "Gemini API", level: 90, category: "AI/ML" },
  { name: "LangChain", level: 75, category: "AI/ML" },
  { name: "Docker", level: 70, category: "Tools" },
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Senior Frontend Engineer",
    company: "TechNova Solutions",
    period: "2022 - Present",
    description: "Leading the frontend migration to Next.js and integrating Gemini AI features for customer support automation."
  },
  {
    role: "Full Stack Developer",
    company: "Creative Pulse Agency",
    period: "2019 - 2022",
    description: "Developed high-fidelity web experiences for Fortune 500 clients using React and WebGL."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Nexus AI Dashboard",
    description: "A comprehensive analytics dashboard powered by Gemini 2.5 to interpret complex datasets into natural language summaries.",
    technologies: ["React", "TypeScript", "Gemini API", "Recharts"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    github: "https://github.com",
    link: "https://example.com"
  },
  {
    id: "2",
    title: "E-Commerce Vision",
    description: "Visual search engine allowing users to find products by uploading images, utilizing vector embeddings.",
    technologies: ["Python", "FastAPI", "React", "Tailwind"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    github: "https://github.com"
  },
  {
    id: "3",
    title: "VoiceFlow Medic",
    description: "Real-time voice transcription and medical note-taking app for doctors using WebSockets and Generative AI.",
    technologies: ["WebRTC", "Node.js", "React", "OpenAI Whisper"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    github: "https://github.com"
  }
];
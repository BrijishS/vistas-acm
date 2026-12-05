export interface Domain {
  id: number;
  slug: string;
  icon: string;
  shortName: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  actions: string[];
  color: string;
}

export const domains: Domain[] = [
  {
    id: 1, slug: "ai-ml", icon: "✳", shortName: "AI & ML",
    name: "Artificial Intelligence & Machine Learning",
    tagline: "THINK / TRAIN / TRANSFORM",
    description: "Explore intelligent systems, data-driven ideas, and the tools shaping how people interact with technology. Turn data and ideas into tools that solve meaningful problems.",
    tags: ["Machine Learning", "Generative AI", "Neural Networks"],
    actions: ["Learn", "Experiment"], color: "#8B35FF",
  },
  {
    id: 2, slug: "cybersecurity", icon: "⌁", shortName: "Cybersecurity",
    name: "Cybersecurity",
    tagline: "ANALYSE / DEFEND / SECURE",
    description: "Understand vulnerabilities, secure systems and develop the mindset needed to protect people, platforms and information. Build the skills behind safer technology.",
    tags: ["Network Security", "Ethical Hacking", "Digital Forensics"],
    actions: ["Test", "Protect"], color: "#8B35FF",
  },
  {
    id: 3, slug: "web-dev", icon: "</>", shortName: "Web Dev",
    name: "Web & App Development",
    tagline: "DESIGN / DEVELOP / DEPLOY",
    description: "Turn ideas into useful digital experiences through design, code, and thoughtful engineering. Build products from responsive websites to full-stack platforms.",
    tags: ["Frontend", "Backend", "Mobile Apps"],
    actions: ["Design", "Develop"], color: "#E600FF",
  },
  {
    id: 4, slug: "data-science", icon: "▥", shortName: "Data Science",
    name: "Data Science",
    tagline: "COLLECT / ANALYSE / VISUALISE",
    description: "Discover how information is structured, analysed and made meaningful. Build data pipelines, visualise insights and uncover patterns that drive better decisions.",
    tags: ["Data Analytics", "Statistics", "Visualisation"],
    actions: ["Analyse", "Discover"], color: "#E600FF",
  },
  {
    id: 5, slug: "cloud-computing", icon: "☁", shortName: "Cloud",
    name: "Cloud Computing",
    tagline: "DEPLOY / SCALE / AUTOMATE",
    description: "Explore scalable infrastructure, cloud-native applications and modern DevOps practices. Learn to build, deploy and manage systems that scale beyond limits.",
    tags: ["Cloud Platforms", "DevOps", "Databases"],
    actions: ["Deploy", "Scale"], color: "#8B35FF",
  },
  {
    id: 6, slug: "emerging-tech", icon: "⌘", shortName: "Emerging Tech",
    name: "Emerging Technologies",
    tagline: "QUESTION / EXPERIMENT / CREATE",
    description: "Stay curious about evolving fields, experiment with new tools and explore ideas that may shape the next generation of computing.",
    tags: ["IoT", "AR / VR", "Blockchain"],
    actions: ["Discover", "Build"], color: "#E600FF",
  },
];

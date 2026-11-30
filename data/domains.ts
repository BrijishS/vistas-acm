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
    id: 1,
    slug: "ai-ml",
    icon: "✳",
    shortName: "AI & ML",
    name: "Artificial Intelligence & Machine Learning",
    tagline: "THINK / TRAIN / TRANSFORM",
    description:
      "Explore intelligent systems, data-driven ideas, and the tools shaping how people interact with technology. Turn data and ideas into tools that solve meaningful problems.",
    tags: ["Machine Learning", "Generative AI", "Neural Networks"],
    actions: ["Learn", "Experiment"],
    color: "#19a8ff",
  },
  {
    id: 2,
    slug: "web-dev",
    icon: "</>",
    shortName: "Web Dev",
    name: "Web & App Development",
    tagline: "DESIGN / DEVELOP / DEPLOY",
    description:
      "Turn ideas into useful digital experiences through design, code, and thoughtful engineering. Design and build useful digital products, from responsive websites to mobile applications and full-stack platforms.",
    tags: ["Frontend", "Backend", "Mobile Apps"],
    actions: ["Design", "Develop"],
    color: "#087bff",
  },
  {
    id: 3,
    slug: "cybersecurity",
    icon: "⌁",
    shortName: "Cybersecurity",
    name: "Cybersecurity",
    tagline: "ANALYSE / DEFEND / SECURE",
    description:
      "Understand vulnerabilities, secure systems and develop the mindset needed to protect people, platforms and information. Understand digital trust and the thinking behind safer technology.",
    tags: ["Network Security", "Ethical Hacking", "Digital Forensics"],
    actions: ["Test", "Protect"],
    color: "#19a8ff",
  },
  {
    id: 4,
    slug: "data-cloud",
    icon: "▥",
    shortName: "Data & Cloud",
    name: "Data Science & Cloud Computing",
    tagline: "COLLECT / UNDERSTAND / SCALE",
    description:
      "Discover how information is structured, analysed and delivered through scalable cloud infrastructure and modern data platforms. Discover how information is organised, stored, and made useful at scale.",
    tags: ["Data Analytics", "Cloud Computing", "Databases"],
    actions: ["Analyse", "Scale"],
    color: "#087bff",
  },
  {
    id: 5,
    slug: "emerging-tech",
    icon: "⌘",
    shortName: "Emerging Tech",
    name: "Emerging Technologies",
    tagline: "QUESTION / EXPERIMENT / CREATE",
    description:
      "Stay curious about evolving fields, experiment with new tools and explore ideas that may shape the next generation of computing. Stay curious about new tools and explore where they might lead next.",
    tags: ["IoT", "AR / VR", "Blockchain"],
    actions: ["Discover", "Build"],
    color: "#19a8ff",
  },
];

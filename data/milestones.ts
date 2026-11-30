export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

// Only verified milestones — chapter chartered May 2025
// Add milestones as they occur
export const milestones: Milestone[] = [
  {
    year: "May 2025",
    title: "ACM Chapter Chartered",
    description: "VISTAS ACM Student Chapter officially chartered at Vels Institute of Science, Technology and Advanced Studies, Chennai.",
    icon: "◎",
  },
  {
    year: "2025",
    title: "Chapter Founded",
    description: "Formation of the founding executive council: President, Vice President, Secretary, Treasurer and core committee members.",
    icon: "◈",
  },
  {
    year: "2025 →",
    title: "The Journey Continues",
    description: "Workshops, events, projects and collaborations being planned by the chapter team. The best is ahead.",
    icon: "→",
  },
];

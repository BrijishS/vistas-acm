export interface Project {
  id: string;
  title: string;
  description: string;
  category?: string;
  techStack: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  tags: string[];
  author?: string;
}

// No projects have been published yet by the VISTAS ACM community.
// Add projects here as they are submitted by chapter members.
export const projects: Project[] = [];

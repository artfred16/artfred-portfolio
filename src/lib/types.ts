export interface Skill {
  name: string;
  level: number;
  icon: string;
  category: 'language' | 'framework' | 'tool';
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  /** Tech used in this role's apps that was built mostly with AI, shown apart from the skills above. */
  aiAssisted?: string[];
  icon: string;
  color: string;
  projects?: string[];
}

export interface Project {
  id: number;
  slug?: string;
  /** What it was called before, so old links still open it. */
  oldSlugs?: string[];
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

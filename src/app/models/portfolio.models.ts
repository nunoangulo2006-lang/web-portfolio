export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  /** Teléfono tal como se muestra en la web, p. ej. '653 846 776'. */
  phone: string;
  socials: SocialLink[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

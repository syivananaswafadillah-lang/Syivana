export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
  type: "work" | "organization" | "project";
  skills?: string[];
}

export interface SkillItem {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  iconName?: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: "Web App" | "Backend" | "UI/UX Design" | "AI/Data Science";
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  featured: boolean;
  achievements?: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  cvUrl: string;
}

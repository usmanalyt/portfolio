export type ThemeMode = "dark" | "light";

export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "Applied AI"
  | "Mobile & IoT"
  | "Desktop & Systems";

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  context: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}

export interface AdditionalWorkItem {
  id: string;
  title: string;
  description: string;
  url?: string;
  linkLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  expectedGraduation: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date?: string;
  note?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

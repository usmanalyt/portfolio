import type { ComponentType } from "react";
import type {
  ContactPayload,
  CredentialItem,
  EducationItem,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
  SkillGroup,
  ThemeMode,
} from "./portfolio";

declare module "@/lib/js/portfolio-helpers" {
  export interface HueSwatch {
    name: string;
    hue: number;
    swatch: string;
  }

  export const HUE_SWATCHES: readonly HueSwatch[];

  export function filterProjectsByQuery(
    projects: readonly ProjectItem[],
    category?: ProjectCategory,
    query?: string
  ): ProjectItem[];

  export function computeSkillStats(skillGroups: readonly SkillGroup[]): {
    domainCount: number;
    totalSkills: number;
    domains: Array<{ domain: string; count: number }>;
  };

  export function validateContactForm(payload: Partial<ContactPayload>): {
    valid: boolean;
    errors: { name?: string; email?: string; message?: string };
    sanitized: ContactPayload;
  };

  export function resolveArticle(phrase: string): "a" | "an";

  export function buildAccentPalette(
    hue: number,
    isDark?: boolean
  ): {
    hue: number;
    primary: string;
    primaryAlt: string;
    soft: string;
  };

  export function buildResumeTextExport(input: {
    profile: {
      fullName: string;
      title: string;
      specialty: string;
      location: string;
      email: string;
      phone: string;
      githubHandle: string;
      linkedinHandle: string;
      about: string;
      aboutSecondary: string;
    };
    experience: readonly ExperienceItem[];
    projects: readonly ProjectItem[];
    education: EducationItem;
    credentials: readonly CredentialItem[];
    skillGroups: readonly SkillGroup[];
  }): string;
}

declare module "@/components/js/ProjectSearchBar" {
  export interface ProjectSearchBarProps {
    categories: readonly ProjectCategory[];
    activeCategory: ProjectCategory;
    onCategoryChange: (category: ProjectCategory) => void;
    query: string;
    onQueryChange: (query: string) => void;
    resultCount: number;
    totalCount: number;
  }
  export const ProjectSearchBar: ComponentType<ProjectSearchBarProps>;
}

declare module "@/components/js/ThemeAccentPicker" {
  export interface ThemeAccentPickerProps {
    theme: ThemeMode;
    toggleTheme: () => void;
    mounted: boolean;
  }
  export const ThemeAccentPicker: ComponentType<ThemeAccentPickerProps>;
}

declare module "@/components/js/ResumeDownloadButton" {
  export interface ResumeDownloadButtonProps {
    profile: {
      fullName: string;
      title: string;
      specialty: string;
      location: string;
      email: string;
      phone: string;
      githubHandle: string;
      linkedinHandle: string;
      about: string;
      aboutSecondary: string;
    };
    experience: readonly ExperienceItem[];
    projects: readonly ProjectItem[];
    education: EducationItem;
    credentials: readonly CredentialItem[];
    skillGroups: readonly SkillGroup[];
    showPrint?: boolean;
  }
  export const ResumeDownloadButton: ComponentType<ResumeDownloadButtonProps>;
}

declare module "@/components/js/ExperienceTimelineCard" {
  export interface ExperienceTimelineCardProps {
    item: ExperienceItem;
    isLatest?: boolean;
  }
  export const ExperienceTimelineCard: ComponentType<ExperienceTimelineCardProps>;
}

declare module "@/components/js/ScrollUpButton" {
  export interface ScrollUpButtonProps {
    threshold?: number;
  }
  export const ScrollUpButton: ComponentType<ScrollUpButtonProps>;
}

declare module "@/components/js/TypedRoleHeadline" {
  export interface TypedRoleHeadlineProps {
    roles: readonly string[];
  }
  export const TypedRoleHeadline: ComponentType<TypedRoleHeadlineProps>;
}

declare module "@/components/js/SocialLinksRow" {
  export interface SocialLinksRowProps {
    githubUrl: string;
    linkedinUrl: string;
    email: string;
    phone?: string;
    label?: string;
    showPhone?: boolean;
  }
  export const SocialLinksRow: ComponentType<SocialLinksRowProps>;
}

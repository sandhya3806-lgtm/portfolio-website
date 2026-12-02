export type SkillCategory = 'Languages' | 'Web & Frontend' | 'Data & Tools';

export interface ProfileInfo {
  fullName: string;
  brandTitle: string;
  roleKicker: string;
  headline: string;
  heroBio: string;
  focusArea: string;
}

export interface AboutInfo {
  introduction: string;
  careerObjective: string;
  pillars: Array<{
    id: string;
    title: string;
    description: string;
  }>;
}

export interface EducationInfo {
  college: string;
  degree: string;
  branch: string;
  academicYear: string;
  graduationYear: string;
  gpa: string;
  coursework: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number; // 0 to 100
  levelLabel: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  technologies: string[];
  role: string;
  timeline: string;
  highlights: string[];
}

export interface ResumeInfo {
  summary: string;
  uploadedFileName: string | null;
  uploadedFileSize: string | null;
  uploadedDataUrl: string | null;
  lastUpdated: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
  location: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  about: AboutInfo;
  education: EducationInfo;
  skills: SkillItem[];
  projects: ProjectItem[];
  resume: ResumeInfo;
  contact: ContactInfo;
}

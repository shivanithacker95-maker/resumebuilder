export type Profession =
  | 'Software / IT'
  | 'HR / Recruiting'
  | 'Sales / Marketing'
  | 'Finance / Accounting'
  | 'Operations / Business'
  | 'Student / Fresher';

export type Level = 'Fresher' | 'Experienced';

export type Template = 'ats-simple' | 'modern' | 'elegant';

export type Tone = 'professional' | 'confident' | 'friendly';

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export interface ImpactMetrics {
  performanceImprovement?: number;
  latencyBefore?: number;
  latencyAfter?: number;
  throughput?: number;
  usersScale?: string;
  errorRateBefore?: number;
  errorRateAfter?: number;
  costSavings?: number;
  slaUptime?: number;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate?: string;
  currentlyWorking: boolean;
  responsibilities: string[];
  metrics?: ImpactMetrics;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  graduationDate: string;
  gpa?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
}

export interface ResumeData {
  profession: Profession;
  level: Level;
  template: Template;
  personalInfo: PersonalInfo;
  summary?: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  certifications: Certification[];
}

export interface CoverLetterData {
  profession: Profession;
  level: Level;
  jobTitle: string;
  company: string;
  jobDescription: string;
  tone: Tone;
  content: string;
  keywords: string[];
}

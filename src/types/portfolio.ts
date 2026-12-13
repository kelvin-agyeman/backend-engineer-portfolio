export type NavSectionId = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

export interface PortfolioProfile {
  fullName: string;
  brandMark: string;
  title: string;
  heroDescription: string;
  availabilityNote: string;
  portraitImage: string;
  portraitAlt: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  hireMeHeading: string;
  hireMeDescription: string;
  hireMeCtaLabel: string;
}

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  capabilities: string;
}

export type ProjectCategoryFilter = 'All' | 'Backend' | 'Systems' | 'In Progress';

export type ProjectVisualType =
  | 'issue-management'
  | 'room-allocation'
  | 'transport-route'
  | 'pos-dashboard';

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterTags: Exclude<ProjectCategoryFilter, 'All'>[];
  description: string;
  status: string;
  isInProgress: boolean;
  visualType: ProjectVisualType;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  docsUrl: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  organizationLogo?: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface ContactContent {
  heading: string;
  description: string;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  navItems: NavItem[];
  about: AboutContent;
  servicesHeading: string;
  servicesIntro: string;
  services: ServiceItem[];
  projectsHeading: string;
  projectsSubtitle: string;
  projectFilters: ProjectCategoryFilter[];
  projects: ProjectItem[];
  skillsHeading: string;
  skills: SkillGroup[];
  experienceHeading: string;
  experience: ExperienceItem[];
  contact: ContactContent;
}

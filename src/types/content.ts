export type EntityType =
  | 'business-unit'
  | 'product'
  | 'platform'
  | 'project'
  | 'venture'
  | 'partner';

export type RelationshipStatus =
  | 'owned'
  | 'operated'
  | 'client-project'
  | 'collaboration'
  | 'partner'
  | 'external';

export type BusinessDivision = 'IVS Academy' | 'IVS Tech' | 'IVS JSC Master';

export interface BusinessUnit {
  id: string;
  name: string;
  divisionType: 'Education' | 'Technology';
  tagline: string;
  officialDomain: string;
  accentColor: 'teal' | 'blue';
  shortDescription: string;
  detailedDescription: string;
  coreCapabilities: string[];
  stakeholdersServed: string[];
  synergyStatement: string;
  order: number;
}

export interface EcosystemEntity {
  id: string;
  slug: string;
  name: string;
  entityType: EntityType;
  relationshipStatus: RelationshipStatus;
  relatedBusinessUnit: BusinessDivision;
  status: 'Active' | 'Deployed' | 'Core Stack' | 'Pilot' | 'Production';
  shortDescription: string;
  overview: string;
  capabilities: string[];
  synergyDescription: string;
  technicalSpecifications?: string[];
  connectedEntities?: string[];
  websiteUrl?: string;
  featuredOnHome: boolean;
  order: number;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  sector: 'Education Delivery' | 'Technology Architecture' | 'Digital Operations' | 'Cryptographic Integrity';
  relatedBusinessUnit: 'IVS Academy' | 'IVS Tech' | 'Joint Initiative';
  summary: string;
  contextAndChallenge: string;
  ivsApproach: string;
  solutionDelivered: string;
  qualitativeOutcome: string;
  relatedEcosystemSlug?: string;
  publishedDate: string;
  featuredOnHome: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Corporate' | 'Education' | 'Technology' | 'Research' | 'Product Updates' | 'Community';
  summary: string;
  author: string;
  publishedDate: string;
  readingTimeMinutes: number;
  featured: boolean;
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  division: 'Corporate Holding' | 'IVS Academy' | 'IVS Tech';
  department: 'Software Engineering' | 'Pedagogical Systems' | 'AI & Automation' | 'Operations' | 'Corporate Governance';
  location: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  strategicPurpose: string;
  coreResponsibilities: string[];
  candidateProfile: string[];
  isOpen: boolean;
  publishedDate: string;
}

export interface Milestone {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  title: string;
  department: string;
  bio: string;
  isVerified: boolean;
}

export interface CorporateInformation {
  legalCompanyNameVi: string;
  legalCompanyNameEn?: string;
  businessRegistrationNumber?: string;
  registeredOffice?: string;
  corporateContactEmail?: string;
  officialWebsites: {
    corporate: string;
    academy: string;
    tech: string;
  };
  statutoryNotices: Array<{
    title: string;
    description: string;
  }>;
}

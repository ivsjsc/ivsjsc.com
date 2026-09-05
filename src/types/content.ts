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
  locale?: 'vi' | 'en';
  title: string;
  summary: string;
  category: 'Education' | 'Technology' | 'Digital Platforms' | 'Community';
  businessUnit: 'IVS Academy' | 'IVS Tech' | 'Joint Initiative';
  context: string;
  challenge: string;
  approach: string;
  solution: string;
  capabilities: string[];
  implementation: string;
  outcome: string;
  relatedBusinessUnit: 'IVS Academy' | 'IVS Tech' | 'Joint Initiative';
  relatedEcosystemEntities?: string[];
  featured: boolean;
  publishedAt: string;
  verificationState: 'verified' | 'configured' | 'draft';
  seo?: {
    title: string;
    description: string;
  };
  image?: string;
  // Backward-compatible properties
  sector?: string;
  contextAndChallenge?: string;
  ivsApproach?: string;
  solutionDelivered?: string;
  qualitativeOutcome?: string;
  relatedEcosystemSlug?: string;
  publishedDate?: string;
  featuredOnHome?: boolean;
}

export interface Article {
  id: string;
  slug: string;
  locale?: 'vi' | 'en';
  title: string;
  summary: string;
  category: 'Corporate' | 'Education' | 'Technology' | 'Research' | 'Product Updates' | 'Community';
  author?: string;
  verificationState?: 'verified' | 'configured' | 'draft';
  publicationState?: 'draft' | 'published';
  publishedAt: string;
  updatedAt?: string;
  hero?: {
    src?: string;
    alt?: string;
    caption?: string;
  };
  body?: string;
  contentSections?: Array<{
    heading?: string;
    paragraphs: string[];
  }>;
  relatedArticles?: string[];
  readingTimeMinutes?: number;
  featured: boolean;
  seo?: {
    title: string;
    description: string;
  };
  // Backward-compatible property
  publishedDate?: string;
}

export interface Career {
  id: string;
  slug: string;
  locale?: 'vi' | 'en';
  title: string;
  department: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  preferredQualifications: string[];
  applicationStatus: 'sample' | 'expression-of-interest' | 'closed' | 'open';
  publishedAt: string;
  isSample: boolean;
  isPublic: boolean;
  verificationState: 'verified' | 'configured' | 'draft';
  division?: 'Corporate / Master Brand' | 'IVS Academy' | 'IVS Tech';
  seo?: {
    title: string;
    description: string;
  };
  // Backward-compatible properties
  strategicPurpose?: string;
  coreResponsibilities?: string[];
  candidateProfile?: string[];
  isOpen?: boolean;
  publishedDate?: string;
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

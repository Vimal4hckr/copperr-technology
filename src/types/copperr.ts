export type CourseCategory =
  | 'Programming'
  | 'AI & Machine Learning'
  | 'Data & Analytics'
  | 'Full Stack Development'
  | 'Cloud & DevOps'
  | 'Other Technology Programmes';

export interface Course {
  id?: string;
  slug: string;
  title: string;
  category: CourseCategory;
  shortDescription: string;
  topics: string[];
  outcomes: string[];
  practicalActivities: string[];
  projectSummary?: string;
  isFeatured: boolean;
  displayOrder: number;
}

export type EnquiryType =
  | 'callback'
  | 'contact'
  | 'course_enquiry'
  | 'corporate_training';

export type EnquiryStatus = 'new' | 'contacted' | 'resolved';

export interface EnquiryRecord {
  id: string;
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  courseTitle?: string;
  preferredTime?: string;
  message?: string;
  status: EnquiryStatus;
  ownerUid?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  institution?: string;
  savedCourses: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceOffering {
  number: string;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
}

export interface MethodologyStage {
  step: string;
  title: string;
  summary: string;
  learnerAction: string;
  mentorFocus: string;
}

export interface ProjectTheme {
  title: string;
  track: string;
  description: string;
  skillsApplied: string[];
}

export interface ClientPartnerLogo {
  id: string;
  name: string;
  group: 'sub_vendor_client' | 'placement_partner';
  logoFileName: string;
  assetPath: string;
}


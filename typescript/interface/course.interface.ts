export interface StatItem {
  value: string;
  label: string;
  description: string;
  starDescription?: string;
  shortDescription?: string;
}

export interface WhyCourseItem {
  iconClass: string;
  title: string;
  description: string;
}

export interface CourseBenefitCard {
  iconKey: 'tools' | 'layers' | 'briefcase' | 'shield';
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CourseSession {
  id: string;
  label: string;
}

export interface StaffMember {
  id: string;
  name: string;
}

export interface AccommodationOption {
  id: string;
  name: string;
  price: number;
  desc?: string;
  images?: string[];
}

export interface PaymentOptionItem {
  id: string;
  name: string;
  price: number;
}

export interface CourseDetails {
  slug: string;
  name: string;
  kicker: string;
  subtitle: string;
  rating: string;
  duration: string;
  mrp: number;
  price: number;
  preview?: string | null;
  highlights: string[];
  included: string[];
  excluded: string[];
  sessions?: CourseSession[];
  staff?: StaffMember[];
  accommodations?: AccommodationOption[];
}

export interface EnrollOptionsResponse {
  courseName: string;
  courseFee: number;
  courseDuration: string;
  sessions: CourseSession[];
  staff: StaffMember[];
  accommodations: AccommodationOption[];
  paymentOptions: PaymentOptionItem[];
}

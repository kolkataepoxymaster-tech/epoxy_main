export type ServiceOption =
  | 'Training'
  | 'Service'
  | 'Dealership / Franchise';

export type ReadinessOption =
  | 'Just looking'
  | 'Interested'
  | 'Very interested'
  | 'Ready now';

export type MaritalStatus = 'single' | 'married';
export type Gender = 'male' | 'female';
export type PaymentPlan = 'full' | 'part';

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface SocialLinkItem {
  name: string;
  iconClass: string;
  className: string;
  url: string;
}

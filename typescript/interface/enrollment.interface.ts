import { Gender, MaritalStatus, PaymentPlan } from '../types/common.types';

export interface EnrollmentFormFields {
  courseName: string;
  courseDuration: string;
  fullName: string;
  contactNo: string;
  address: string;
  dateOfBirth: string;
  status: MaritalStatus;
  nationality: string;
  gender: Gender;
  postcode: string;
  city: string;
  state: string;
  email: string;
  sessionId: string;
  referralCode: string;
  staffId: string;
  roomStaying: boolean;
  rentAmount: string;
  accommodationId: string;
  paymentPlan: PaymentPlan;
  agreeTerms: boolean;
  profilePhoto: File | null;
  aadharCard: File | null;
  aadharBackCard: File | null;
}

export interface SubmitEnrollmentResponse {
  enrollmentId: string;
  application: {
    course: string;
    total: number;
    part: number;
    paymentPlan: PaymentPlan;
  };
  message: string;
}

export interface InitiatePaymentPayload {
  enrollmentId: string;
  mode: PaymentPlan;
}

export interface InitiatePaymentResponse {
  paymentId: string;
  referenceId: string;
  amount: number;
  currency: string;
  mode: PaymentPlan;
  message: string;
}

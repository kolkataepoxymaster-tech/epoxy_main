import { ReadinessOption, ServiceOption } from '../types/common.types';

export interface CreateLeadPayload {
  name: string;
  phone: string;
  pincode: string;
  service: ServiceOption;
  email?: string;
  readiness: ReadinessOption;
  notes?: string;
}

export interface CreateLeadResponse {
  lead: CreateLeadPayload & { id: string; createdAt: string };
  message: string;
}

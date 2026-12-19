import { axiosInstance } from '@/services/api/axiosInstance';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  InitiatePaymentPayload,
  InitiatePaymentResponse,
  SubmitEnrollmentResponse,
} from '@/typescript/interface/enrollment.interface';
import { ApiEnvelope } from '@/typescript/types/common.types';

export async function submitEnrollmentForm(
  formData: FormData,
): Promise<SubmitEnrollmentResponse> {
  const { data } = await axiosInstance.post<ApiEnvelope<SubmitEnrollmentResponse>>(
    ENDPOINTS.ENROLLMENTS,
    formData,
  );
  return data.data;
}

export async function initiateEnrollmentPayment(
  payload: InitiatePaymentPayload,
): Promise<InitiatePaymentResponse> {
  const { data } = await axiosInstance.post<ApiEnvelope<InitiatePaymentResponse>>(
    ENDPOINTS.INITIATE_PAYMENT,
    payload,
  );
  return data.data;
}

import { axiosInstance } from '@/services/api/axiosInstance';
import { ENDPOINTS } from '@/services/api/endpoints';
import { CreateLeadPayload, CreateLeadResponse } from '@/typescript/interface/lead.interface';
import { ApiEnvelope } from '@/typescript/types/common.types';

export async function submitLeadRequest(payload: CreateLeadPayload): Promise<CreateLeadResponse> {
  const { data } = await axiosInstance.post<ApiEnvelope<CreateLeadResponse>>(
    ENDPOINTS.LEADS,
    payload,
  );
  return data.data;
}

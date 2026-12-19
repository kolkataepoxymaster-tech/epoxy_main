import { axiosInstance } from '@/services/api/axiosInstance';
import { ENDPOINTS } from '@/services/api/endpoints';
import { BranchItem } from '@/typescript/interface/branch.interface';
import { ApiEnvelope } from '@/typescript/types/common.types';

export async function fetchBranches(): Promise<BranchItem[]> {
  const { data } = await axiosInstance.get<ApiEnvelope<BranchItem[]> | BranchItem[]>(
    ENDPOINTS.BRANCHES,
  );
  if (Array.isArray(data)) {
    return data;
  }
  return Array.isArray(data?.data) ? data.data : [];
}

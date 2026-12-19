import { axiosInstance } from '@/services/api/axiosInstance';
import { ENDPOINTS } from '@/services/api/endpoints';
import { CourseDetails, EnrollOptionsResponse } from '@/typescript/interface/course.interface';
import { ApiEnvelope } from '@/typescript/types/common.types';

export async function fetchFeaturedCourse(): Promise<CourseDetails> {
  const { data } = await axiosInstance.get<ApiEnvelope<CourseDetails>>(ENDPOINTS.FEATURED_COURSE);
  return data.data;
}

export async function fetchEnrollOptions(): Promise<EnrollOptionsResponse> {
  const { data } = await axiosInstance.get<ApiEnvelope<EnrollOptionsResponse>>(
    ENDPOINTS.ENROLL_OPTIONS,
  );
  return data.data;
}

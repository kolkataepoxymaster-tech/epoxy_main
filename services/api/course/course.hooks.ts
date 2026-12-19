import { useQuery } from '@tanstack/react-query';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { fetchEnrollOptions, fetchFeaturedCourse } from './course.api';

export const COURSE_QUERY_KEYS = {
  featured: ['course', 'featured'] as const,
  enrollOptions: ['course', 'enroll-options'] as const,
};

export function useFeaturedCourseQuery() {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.featured,
    queryFn: fetchFeaturedCourse,
    placeholderData: FEATURED_COURSE_FALLBACK,
    retry: 1,
  });
}

export function useEnrollOptionsQuery() {
  return useQuery({
    queryKey: COURSE_QUERY_KEYS.enrollOptions,
    queryFn: fetchEnrollOptions,
    retry: 1,
  });
}

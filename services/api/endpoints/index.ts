export const ENDPOINTS = {
  HEALTH: '/health',
  LEADS: '/leads',
  REGISTER: '/register',
  FEATURED_COURSE: '/courses/featured',
  ENROLL_OPTIONS: '/courses/enroll-options',
  COURSE_BY_SLUG: (slug: string) => `/courses/${slug}`,
  ENROLLMENTS: '/enrollments',
  INITIATE_PAYMENT: '/payments/initiate',
  BRANCHES: '/branches',
} as const;

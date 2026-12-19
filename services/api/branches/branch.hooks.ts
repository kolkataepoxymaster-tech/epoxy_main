import { useQuery } from '@tanstack/react-query';
import { BRANCHES_FALLBACK } from '@/json/academyData';
import { fetchBranches } from './branch.api';

export const BRANCH_QUERY_KEYS = {
  list: ['branches', 'list'] as const,
};

export function useBranchesQuery() {
  return useQuery({
    queryKey: BRANCH_QUERY_KEYS.list,
    queryFn: fetchBranches,
    placeholderData: BRANCHES_FALLBACK,
    retry: 1,
  });
}

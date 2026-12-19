import { useMutation } from '@tanstack/react-query';
import { submitLeadRequest } from './lead.api';

export function useCreateLeadMutation() {
  return useMutation({
    mutationFn: submitLeadRequest,
  });
}

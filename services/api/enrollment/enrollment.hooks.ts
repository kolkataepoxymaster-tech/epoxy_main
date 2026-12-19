import { useMutation } from '@tanstack/react-query';
import { initiateEnrollmentPayment, submitEnrollmentForm } from './enrollment.api';

export function useSubmitEnrollmentMutation() {
  return useMutation({
    mutationFn: submitEnrollmentForm,
  });
}

export function useInitiatePaymentMutation() {
  return useMutation({
    mutationFn: initiateEnrollmentPayment,
  });
}

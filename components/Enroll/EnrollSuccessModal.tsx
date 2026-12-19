'use client';

import { useInitiatePaymentMutation } from '@/services/api/enrollment/enrollment.hooks';
import { useToast } from '@/hooks/useToast';
import { formatInr } from '@/lib/validation';
import { SubmitEnrollmentResponse } from '@/typescript/interface/enrollment.interface';

interface EnrollSuccessModalProps {
  submission: SubmitEnrollmentResponse | null;
  onClose: () => void;
}

export function EnrollSuccessModal({ submission, onClose }: EnrollSuccessModalProps) {
  const paymentMutation = useInitiatePaymentMutation();
  const { info, error } = useToast();

  if (!submission) return null;

  const { enrollmentId, application } = submission;

  const handlePay = async (mode: 'full' | 'part') => {
    try {
      const res = await paymentMutation.mutateAsync({ enrollmentId, mode });
      info(`Payment Reference ${res.referenceId} created (${formatInr(res.amount)}). ${res.message}`);
    } catch (err) {
      error(err instanceof Error ? err.message : 'Unable to initiate payment.');
    }
  };

  return (
    <div className="success-modal">
      <div className="success-modal-content">
        <h2>Application Submitted Successfully!</h2>
        <p>Thank you for registering! Your application has been received.</p>
        <h3>Complete Your Payment</h3>
        <p className="order-subtext">Pay securely online (card, UPI, netbanking)</p>

        <button
          type="button"
          className="pay-now-button"
          disabled={paymentMutation.isPending}
          onClick={() => handlePay('full')}
        >
          💳 Full Payment – {formatInr(application.total)}
        </button>

        {application.part > 0 && (
          <button
            type="button"
            className="pay-part-button"
            disabled={paymentMutation.isPending}
            onClick={() => handlePay('part')}
          >
            👛 Part Payment – {formatInr(application.part)}
          </button>
        )}

        <p style={{ marginTop: 14 }}>
          <strong>Course:</strong> {application.course}
          <br />
          <strong>Total Fee:</strong> {formatInr(application.total)}/- <small>(GST included)</small>
        </p>

        <button type="button" className="success-modal-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

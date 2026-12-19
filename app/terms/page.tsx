import { SITE_CONFIG } from '@/config/site.config';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';

export default function TermsPage() {
  return (
    <div className="enroll-page">
      <SiteHeader variant="subpage" />

      <main className="container" style={{ padding: '48px 24px 72px', maxWidth: 880 }}>
        <div className="form-section">
          <h1 style={{ fontSize: '2rem', marginBottom: 16 }}>
            Terms, Privacy &amp; Refund Policies
          </h1>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Applicable to all training programs, service inquiries, and enrollments at{' '}
            <strong>{SITE_CONFIG.name}</strong>.
          </p>

          <h3 id="terms" style={{ marginTop: 28 }}>
            Terms of Use
          </h3>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Seats for hands-on training batches are confirmed upon registration and fee payment.
            Applicants must provide accurate personal and identity details (including Aadhaar
            verification documents) during enrollment.
          </p>

          <h3 id="privacy" style={{ marginTop: 24 }}>
            Privacy Policy
          </h3>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Contact information, inquiry notes, and uploaded enrollment documents are used strictly
            for admissions processing, batch scheduling, and student support.
          </p>

          <h3 id="refund" style={{ marginTop: 24 }}>
            Refund Policy
          </h3>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Refund or batch-rescheduling requests must be communicated to our helpline prior to the
            start of your scheduled batch.
          </p>

          <h3 id="cookies" style={{ marginTop: 24 }}>
            Cookie Policy
          </h3>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Essential browser storage is used only to remember modal preferences and keep your form
            experience smooth.
          </p>

          <h3 id="disclaimer" style={{ marginTop: 24 }}>
            Disclaimer
          </h3>
          <p style={{ color: 'var(--cd-ink-soft)' }}>
            Any results or earnings figures shown are personal results of the individuals referenced
            and are not typical. Your results will vary based on background, experience, and
            commitment.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

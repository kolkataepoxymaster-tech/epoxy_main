import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site.config';
import { ROUTES } from '@/lib/routes';
import { formatInr } from '@/lib/validation';

interface OrderSummaryCardProps {
  courseName: string;
  courseDuration: string;
  selectedPlanPrice: number;
  selectedAccommodation: { name: string; price: number } | null;
}

export function OrderSummaryCard({
  courseName,
  courseDuration,
  selectedPlanPrice,
  selectedAccommodation,
}: OrderSummaryCardProps) {
  const accommodationFee = selectedAccommodation?.price || 0;
  const total = selectedPlanPrice + accommodationFee;

  return (
    <div className="order-card">
      <h3 className="order-title">Order Details</h3>
      <div className="order-logo">
        <h2>{SITE_CONFIG.name.toUpperCase()}</h2>
        <h3>Online Training</h3>
      </div>

      <div className="order-line">
        <strong>Course Name</strong>
        <div className="order-amount">{courseName || '--'}</div>
      </div>
      <div className="order-line">
        <div className="order-subtext">Duration</div>
        <div className="order-subtext">{courseDuration || '--'}</div>
      </div>

      <hr />

      <div className="order-line">
        <div>
          <strong>Course Fee</strong>
          <div className="order-subtext">Online Training</div>
        </div>
        <div className="order-amount">{formatInr(selectedPlanPrice)}</div>
      </div>

      {selectedAccommodation && (
        <div className="order-line">
          <div>
            <strong>Accommodation</strong>
            <div className="order-subtext">{selectedAccommodation.name}</div>
          </div>
          <div className="order-amount">{formatInr(accommodationFee)}</div>
        </div>
      )}

      <hr />

      <div className="order-line total">
        <span>Total</span>
        <span>{formatInr(total)}</span>
      </div>

      <div className="order-footer-links">
        <Link href={`${ROUTES.TERMS}#privacy`}>Privacy Policy</Link>
        <Link href={`${ROUTES.TERMS}#refund`}>Refund Policy</Link>
        <Link href={ROUTES.CONTACT}>Contact Us</Link>
      </div>
    </div>
  );
}

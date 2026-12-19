import { formatInr } from '@/lib/validation';
import { AccommodationOption } from '@/typescript/interface/course.interface';

export function AccommodationPreviewPanel({
  accommodation,
}: {
  accommodation: AccommodationOption | null;
}) {
  if (!accommodation) return null;

  return (
    <aside className="accommodation-panel">
      <h3 style={{ marginTop: 0 }}>Your selected stay</h3>
      {accommodation.images && accommodation.images.length > 0 && (
        <div className="accommodation-panel-images">
          {accommodation.images.map((url, idx) => (
            <img key={`${url}-${idx}`} src={url} alt={accommodation.name} />
          ))}
        </div>
      )}
      <div className="accommodation-panel-name">{accommodation.name}</div>
      <div className="accommodation-panel-price">{formatInr(accommodation.price)}</div>
      {accommodation.desc && <p className="accommodation-panel-desc">{accommodation.desc}</p>}
    </aside>
  );
}

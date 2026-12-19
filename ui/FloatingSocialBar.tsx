'use client';

import { SOCIAL_LINKS } from '@/json/academyData';

export function FloatingSocialBar() {
  return (
    <aside className="floating-social-bar" aria-label="Social media links">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`floating-social-link ${item.className}`}
          aria-label={item.name}
          title={item.name}
        >
          <span className="floating-social-label">{item.name}</span>
          <span className="floating-social-icon">
            <i className={item.iconClass} aria-hidden="true" />
          </span>
        </a>
      ))}
    </aside>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useBranchesQuery } from '@/services/api/branches/branch.hooks';
import { BRANCHES_FALLBACK } from '@/json/academyData';
import { BranchItem } from '@/typescript/interface/branch.interface';

function resolveDefaultBranch(branches: BranchItem[]): BranchItem | undefined {
  return (
    branches.find((branch) => branch.name.trim().toLowerCase() === 'assam') ??
    branches.find((branch) => branch.id === 1) ??
    branches[0]
  );
}

export function BranchSwitcher() {
  const { t } = useTranslation();
  const { data } = useBranchesQuery();
  const branches = data && data.length > 0 ? data : [];
  const defaultBranch = resolveDefaultBranch(branches);

  const [selectedBranchId, setSelectedBranchId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const currentBranch =
    branches.find((branch) => branch.id === selectedBranchId) ?? defaultBranch;

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (branch: BranchItem) => {
    setSelectedBranchId(branch.id);
    setOpen(false);

    if (
      branch.id !== currentBranch?.id &&
      (branch.websiteUrl.startsWith('http://') || branch.websiteUrl.startsWith('https://'))
    ) {
      window.location.assign(branch.websiteUrl);
    }
  };

  if (!currentBranch) return null;

  return (
    <div ref={rootRef} className={`lang-switcher branch-switcher${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('header.branchLabel', { defaultValue: 'Select Branch' })}
        onClick={() => setOpen((prev) => !prev)}
      >
        <i className="fas fa-location-dot lang-globe" aria-hidden="true" />
        <span className="lang-current">{currentBranch.name}</span>
        <svg
          className="lang-caret"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ul
          className="lang-menu"
          role="listbox"
          aria-label={t('header.branchLabel', { defaultValue: 'Select Branch' })}
        >
          {branches.map((branch) => {
            const selected = branch.id === currentBranch.id;
            return (
              <li key={branch.id} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`lang-option${selected ? ' is-selected' : ''}`}
                  onClick={() => handleSelect(branch)}
                >
                  {branch.name}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

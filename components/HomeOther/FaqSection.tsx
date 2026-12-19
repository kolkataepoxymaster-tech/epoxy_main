'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LANDING_FAQS } from '@/json/academyData';
import { FaqItem } from '@/typescript/interface/course.interface';

export function FaqSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rawFaqs = t('faq.items', { returnObjects: true });
  const faqs = Array.isArray(rawFaqs) ? (rawFaqs as FaqItem[]) : LANDING_FAQS;

  return (
    <div className="faq-wrapper">
      <div className="workshop-benefits">
        <h3>{t('faq.heading')}</h3>

        <div className="pro-faq-list">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className={`pro-faq-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="pro-faq-q"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className="arrow">▾</span>
                </button>
                <div className="pro-faq-a">{faq.answer}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

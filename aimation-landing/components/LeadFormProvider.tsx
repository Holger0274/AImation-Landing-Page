'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'framer-motion';
import { trackEvent } from '@/lib/analytics';

// The dialog, validation and form library are only needed after a contact request.
const LeadFormModal = dynamic(() => import('@/components/LeadFormModal'), {
  loading: () => <div role="status" className="fixed inset-0 z-[100] grid place-items-center bg-ground/80" aria-busy="true">
    <span className="motion-safe:animate-spin w-8 h-8 rounded-full border-2 border-line border-t-magenta" />
  </div>,
});

interface LeadFormContextValue {
  openLeadForm: () => void;
  openTrainingEnquiry: (draft: string) => void;
}

const LeadFormContext = createContext<LeadFormContextValue | null>(null);

export function useLeadForm() {
  const ctx = useContext(LeadFormContext);
  if (!ctx) {
    throw new Error('useLeadForm muss innerhalb von LeadFormProvider verwendet werden');
  }
  return ctx;
}

/**
 * Stellt das Erstgespräch-Modal global bereit und faengt Klicks auf jeden
 * Link ab, dessen href auf "#kontakt" endet (Header, Footer, Unterseiten-CTAs).
 * Ohne das oeffnete "#kontakt" auf Seiten ohne eigenen #kontakt-Anker gar nichts,
 * siehe aimation-website-specs/2026-07-18_spec-01-technik-fixes.md Punkt 6.
 */
export default function LeadFormProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<{ draft?: string } | null>(null);

  const openLeadForm = useCallback(() => {
    void trackEvent('contact-open');
    setDialog({});
  }, []);

  const openTrainingEnquiry = useCallback((draft: string) => {
    void trackEvent('contact-open');
    setDialog({ draft });
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement)?.closest?.('a[href$="#kontakt"]');
      if (anchor) {
        e.preventDefault();
        openLeadForm();
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [openLeadForm]);

  return (
    <LeadFormContext.Provider value={{ openLeadForm, openTrainingEnquiry }}>
      <MotionConfig reducedMotion="user">
      {children}
      {dialog && <LeadFormModal isOpen draft={dialog.draft} onClose={() => setDialog(null)} />}
      </MotionConfig>
    </LeadFormContext.Provider>
  );
}

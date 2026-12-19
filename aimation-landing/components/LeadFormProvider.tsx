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
  const [isOpen, setIsOpen] = useState(false);

  const openLeadForm = useCallback(() => {
    void trackEvent('contact-open');
    setIsOpen(true);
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
    <LeadFormContext.Provider value={{ openLeadForm }}>
      <MotionConfig reducedMotion="user">
      {children}
      {isOpen && <LeadFormModal isOpen onClose={() => setIsOpen(false)} />}
      </MotionConfig>
    </LeadFormContext.Provider>
  );
}

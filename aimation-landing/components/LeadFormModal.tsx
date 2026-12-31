'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Loader2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { workshops, workshopPath } from '@/lib/data/workshops';
import { trackEvent } from '@/lib/analytics';

const leadFormSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(254),
  firma: z.string().optional(),
  unternehmensgroesse: z.string().optional(),
  telefon: z.string().optional(),
  herausforderung: z.string().max(500).optional(),
  datenschutz: z.boolean().refine((val) => val === true),
});

type LeadFormData = z.infer<typeof leadFormSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  draft?: string;
  onClose: () => void;
}

export default function LeadFormModal({ isOpen, onClose, draft }: LeadFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations('leadForm');
  const path = usePathname();
  const en = useLocale() === 'en';
  const workshop = workshops.find(w => workshopPath(w.slug) === path);
  const training = workshop || path === '/ki-schulungen-mittelstand';
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [submitError, setSubmitError] = useState(false);
  const [receipt, setReceipt] = useState<'sent' | 'saved' | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: draft ? { herausforderung: draft } : workshop ? { herausforderung: en
      ? `We are interested in “${workshop.en.name}”.`
      : `Uns interessiert das Thema „${workshop.de.name}“.` } : undefined,
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (!response.ok || result.success !== true) {
        setSubmitError(true);
        return;
      }

      setReceipt(result.emailAccepted === true ? 'sent' : 'saved');
      reset();
      void trackEvent('contact-submit');
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-[#071013]/80 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[60] w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain bg-surface rounded-2xl border border-line shadow-2xl"
          aria-label={t('ariaLabel')}
          onOpenAutoFocus={() => {
            returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const opener = returnFocusRef.current;
            if (opener?.isConnected && opener !== document.body) opener.focus();
            else document.querySelector<HTMLElement>('button[aria-controls="mobile-navigation"]')?.focus();
          }}
        >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-raised hover:bg-raised transition-colors"
              aria-label={t('closeAriaLabel')}
            >
              <X className="w-5 h-5 text-ink" />
            </button>

            {/* Form */}
            <div className="p-8 md:p-12">
              <div className="mb-8" role={receipt ? 'status' : undefined}>
                {receipt ? (
                  <>
                    <Dialog.Title className="text-3xl font-bold text-ink font-heading mb-3 pr-6">
                      {t(receipt === 'sent' ? 'successTitle' : 'savedTitle')}
                    </Dialog.Title>
                    <Dialog.Description className="text-muted font-body">
                      {t(receipt === 'sent' ? 'successText' : 'savedText')}
                    </Dialog.Description>
                    {receipt === 'saved' && (
                      <a className="inline-flex min-h-11 items-center text-ink underline underline-offset-4" href="mailto:info@aimation.de">info@aimation.de</a>
                    )}
                    <button type="button" className="engineering-button mt-6" autoFocus onClick={onClose}>
                      {t('closeAriaLabel')}
                    </button>
                  </>
                ) : (
                  <>
                    <Dialog.Title className="text-3xl md:text-4xl font-bold text-ink font-heading mb-3 pr-6">
                      {t('headline')}{' '}
                      <span className="text-magenta-light">{t('headlineHighlight')}</span>
                    </Dialog.Title>
                    <Dialog.Description className="text-muted font-body">
                      {draft ? (en ? 'Your selection is in the message below. Edit it before sending.' : 'Ihr Vorschlag steht im Nachrichtenfeld. Sie können ihn vor dem Senden ändern.') : t('subline')}
                    </Dialog.Description>
                  </>
                )}
              </div>

              {!receipt && <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    {t('nameLabel')}
                  </label>
                  <input
                    id="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  maxLength={200}
                    autoComplete="name"
                    type="text"
                    {...register('name')}
                    className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all text-ink bg-surface"
                    placeholder={t('namePlaceholder')}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1 text-sm text-red-300">{t('validation.nameRequired')}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    {t('emailLabel')}
                  </label>
                  <input
                    id="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  maxLength={254}
                    autoComplete="email"
                    type="email"
                    {...register('email')}
                    className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all text-ink bg-surface"
                    placeholder={t('emailPlaceholder')}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1 text-sm text-red-300">{t('validation.emailInvalid')}</p>
                  )}
                </div>

                {/* Herausforderung */}
                <div>
                  <label
                    htmlFor="herausforderung"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    {training ? t('trainingLabel') : t('herausforderungLabel')}
                  </label>
                  <textarea
                    id="herausforderung"
                    aria-invalid={!!errors.herausforderung}
                    aria-describedby={errors.herausforderung ? 'herausforderung-error' : undefined}
                  maxLength={500}
                    {...register('herausforderung')}
                    rows={draft ? 6 : 3}
                    className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all resize-none text-ink bg-surface"
                    placeholder={training ? t('trainingPlaceholder') : t('herausforderungPlaceholder')}
                  />
                  {errors.herausforderung && (
                    <p id="herausforderung-error" role="alert" className="mt-1 text-sm text-red-300">
                      {t('validation.herausforderungMax')}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-dim">
                    {t('herausforderungHint')}
                  </p>
                </div>

                <details className="rounded-lg border border-line px-4">
                  <summary className="min-h-11 py-3 cursor-pointer text-sm text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-magenta-light">
                    {t('optionalDetails')}
                  </summary>
                  <div className="space-y-6 pb-4">
                {/* Firma */}
                <div>
                  <label
                    htmlFor="firma"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    {t('firmaLabel')}
                  </label>
                  <input
                    id="firma"
                    maxLength={200}
                    autoComplete="organization"
                    type="text"
                    {...register('firma')}
                    className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all text-ink bg-surface"
                    placeholder={t('firmaPlaceholder')}
                  />
                  {errors.firma && (
                    <p role="alert" className="mt-1 text-sm text-red-300">{errors.firma.message}</p>
                  )}
                </div>

                {/* Unternehmensgröße & Telefon */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="unternehmensgroesse"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      {t('unternehmensgroesseLabel')}
                    </label>
                    <select
                      id="unternehmensgroesse"
                      {...register('unternehmensgroesse')}
                      className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all bg-surface text-ink"
                    >
                      <option value="">{t('unternehmensgroessePlaceholder')}</option>
                      <option value="10-50">{t('sizeOption1')}</option>
                      <option value="50-250">{t('sizeOption2')}</option>
                      <option value="250-1000">{t('sizeOption3')}</option>
                      <option value="1000+">{t('sizeOption4')}</option>
                    </select>
                    {errors.unternehmensgroesse && (
                      <p role="alert" className="mt-1 text-sm text-red-300">
                        {errors.unternehmensgroesse.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="telefon"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      {t('telefonLabel')}
                    </label>
                    <input
                      id="telefon"
                      maxLength={60}
                      autoComplete="tel"
                      type="tel"
                      {...register('telefon')}
                      className="w-full px-4 py-3 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f90093] focus:border-transparent transition-all text-ink bg-surface"
                      placeholder={t('telefonPlaceholder')}
                    />
                  </div>
                </div>

                  </div>
                </details>

                {/* Datenschutz */}
                <div className="flex items-start">
                  <input
                    id="datenschutz"
                    aria-invalid={!!errors.datenschutz}
                    aria-describedby={errors.datenschutz ? 'datenschutz-error' : undefined}
                    type="checkbox"
                    {...register('datenschutz')}
                    className="mt-1 h-5 w-5 border-line rounded text-magenta-light focus:ring-[#f90093]"
                  />
                  <label htmlFor="datenschutz" className="ml-3 text-sm text-muted">
                    {t('datenschutzLabel')}{' '}
                    <a
                      href="/datenschutz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-magenta-light underline hover:no-underline"
                    >
                      {t('datenschutzLink')}
                    </a>{' '}
                    {t('datenschutzEnd')}
                  </label>
                </div>
                {errors.datenschutz && (
                  <p id="datenschutz-error" role="alert" className="mt-1 text-sm text-red-300">{t('validation.datenschutzRequired')}</p>
                )}

                {submitError && <div role="alert" className="text-sm text-red-300">
                  <p>{t('errorGeneric')}</p>
                  <p className="mt-2 text-muted">{t('errorContact')}<a className="underline underline-offset-4 focus-visible:outline focus-visible:outline-2" href="mailto:info@aimation.de">info@aimation.de</a></p>
                </div>}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#f90093] to-[#ff4ecd] text-[#071013] rounded-lg font-heading font-semibold text-lg hover:shadow-[0_0_30px_rgba(249,0,147,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      {t('submitting')}
                    </>
                  ) : (
                    t('submitButton')
                  )}
                </button>

                <p className="text-xs text-center text-dim">
                  {t('submitNote')}
                </p>
              </form>}
            </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

'use client';

import { useEffect } from 'react';
import { useLeadForm } from '@/components/LeadFormProvider';
import { enableIntro } from './story';

export default function StoryControls({ en }: { en: boolean }) {
  const { openLeadForm } = useLeadForm();
  useEffect(() => {
    const hero = document.getElementById('w01intro');
    if (hero) return enableIntro(hero, en, openLeadForm);
  }, [en, openLeadForm]);
  return null;
}

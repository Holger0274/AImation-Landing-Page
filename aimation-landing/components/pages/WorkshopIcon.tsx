'use client';

import Copilot from '@lobehub/icons/es/Copilot/components/Color';
import OpenAI from '@lobehub/icons/es/OpenAI/components/Mono';
import Image from 'next/image';
import { DraftingCompass, MousePointerClick, Workflow } from 'lucide-react';
import type { WorkshopSlug } from '@/lib/data/workshops';

export function OfficeIcon({ app, size = 25 }: { app: 'word' | 'outlook' | 'excel' | 'teams' | 'powerpoint' | 'copilot-studio'; size?: number }) {
  const format = app === 'word' || app === 'outlook' ? 'png' : 'svg';
  return <Image alt="" width={size} height={size} unoptimized src={`/images/schulungen/${app}.${format}`} />;
}

const icons = {
  'ki-technische-produktentwicklung': DraftingCompass,
  'ki-von-anfang-an': MousePointerClick,
  'ki-im-buero': OpenAI,
  'microsoft-365-copilot': Copilot,
  'copilot-fortgeschrittene': Copilot,
  'excel-mit-copilot': ({ size }: { size: number }) => <OfficeIcon app="excel" size={size} />,
  'copilot-studio-agenten': ({ size }: { size: number }) => <OfficeIcon app="copilot-studio" size={size} />,
  'ki-workflows-automatisieren': Workflow,
} satisfies Record<WorkshopSlug, unknown>;

export default function WorkshopIcon({ slug, size = 25 }: { slug: WorkshopSlug; size?: number }) {
  const Icon = icons[slug];
  return <span aria-hidden="true" className="inline-flex shrink-0"><Icon size={size} /></span>;
}

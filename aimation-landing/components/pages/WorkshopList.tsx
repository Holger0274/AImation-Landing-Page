import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { workshops, workshopPath } from '@/lib/data/workshops';
import WorkshopIcon from './WorkshopIcon';
import s from './Workshops.module.css';

export default function WorkshopList({ en, compact = false }: { en: boolean; compact?: boolean }) {
  const lang = en ? 'en' : 'de';
  return (
    <ul className={compact ? s.compact : s.list}>
      {workshops.map(({ slug, [lang]: copy }, index) => (
        <li key={slug}>
          <Link href={workshopPath(slug)} className={s.course}>
            {!compact && <span className={s.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
            <WorkshopIcon slug={slug} size={compact ? 21 : 26} />
            <span>
              <strong>{copy.name}</strong>
              {!compact && <span className={s.example}>{copy.example}</span>}
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

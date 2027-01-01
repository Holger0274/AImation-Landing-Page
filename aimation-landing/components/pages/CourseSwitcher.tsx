import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { workshops, workshopPath, type WorkshopSlug } from '@/lib/data/workshops';
import WorkshopIcon, { ClaudeIcon } from './WorkshopIcon';
import s from './CourseSwitcher.module.css';

export default function CourseSwitcher({ en, current }: { en: boolean; current: WorkshopSlug }) {
  const prefix = en ? '/en' : '';
  const tab = (slug: WorkshopSlug, label: string) => <a href={prefix + workshopPath(slug)} aria-current={slug === current ? 'page' : undefined}>
    <WorkshopIcon slug={slug} size={24}/>{slug === 'ki-im-buero' && <ClaudeIcon/>}{label}
  </a>;
  return <nav className={s.switcher} aria-label={en ? 'Switch course' : 'Schulung wechseln'}>
    <div className={s.shortcuts}>
      {tab('microsoft-365-copilot', 'Microsoft 365 Copilot')}
      {tab('copilot-studio-agenten', 'Copilot Studio')}
      {tab('ki-im-buero', 'ChatGPT & Claude')}
      {tab('ki-technische-produktentwicklung', en ? 'Engineering' : 'Produktentwicklung')}
    </div>
    <details>
      <summary>{en ? 'All '+workshops.length+' courses' : 'Alle '+workshops.length+' Schulungen'} <ChevronDown size={18}/></summary>
      <ol>
        {workshops.map(({slug, [en ? 'en' : 'de']: copy}) =>
          <li key={slug}><a href={prefix + workshopPath(slug)} aria-current={current === slug ? 'page' : undefined}>
            <WorkshopIcon slug={slug} size={26}/>
            <span><strong>{copy.name}</strong><small>{copy.example}</small></span>
            {slug === current ? <small>{en ? 'Here' : 'Hier'}</small> : <ArrowUpRight size={17}/>}
          </a></li>)}
      </ol>
      <a className="engineering-text-link" href={prefix + '/ki-schulungen-mittelstand#programm'}>{en ? 'Find a course for your team' : 'Passenden Kurs fürs Team finden'} →</a>
    </details>
  </nav>;
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { BlogEntry } from '@/lib/data/blog-index';
import s from './blog-overview.module.css';

const normalize = (value: string) => value.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim();
const date = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });

export default function BlogSearch({ entries, topic }: { entries: BlogEntry[]; topic?: string }) {
  const [query, setQuery] = useState('');
  const words = normalize(query).split(' ').filter(Boolean);
  const items = words.length ? entries.filter(entry => {
    const line = normalize([entry.title, entry.excerpt, entry.headings, entry.slug, entry.tag, entry.topic, entry.format].join(' '));
    return words.every(w => line.includes(w));
  }) : entries;
  const feature = !topic && !words.length;

  return <section aria-label="Fachartikel">
    <div className={s.toolbar}>
      <h2 aria-live="polite">{feature ? 'Neu im Blog' : items.length === 1 ? '1 Beitrag' : items.length + ' Beiträge'}</h2>
      <div role="search" className={s.search}>
        <Search size={20} aria-hidden="true" />
        <input type="search" aria-label={topic ? 'Suche in ' + topic : 'Alle Beiträge durchsuchen'} placeholder={topic ? 'Im Thema suchen' : 'CAD, Schaltplan, Normen …'}
          value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Suche löschen" onClick={event => {
          setQuery(''); event.currentTarget.parentElement?.querySelector('input')?.focus();
        }}><X size={19} aria-hidden="true" /></button>}
      </div>
    </div>
    {!items.length && <div className={s.empty}>Kein Treffer. Versuchen Sie einen kürzeren Begriff. {topic && <Link href="/blog">Alle Themen anzeigen</Link>}</div>}
    <div className={s.grid}>
      {items.map((entry, index) => {
        const big = feature && index < 2;
        return <article className={big ? s.lead : s.row} key={entry.slug}>
          <Link href={'/blog/' + entry.slug} prefetch={false}>
            <div className={s.picture}>
              <Image src={entry.image.src} alt={entry.image.alt} width={640} height={360} unoptimized priority={big} />
            </div>
            <div className={s.copy}>
              <div className={s.meta}>{entry.topic}<span> · {entry.format}</span></div>
              <h3>{entry.title}</h3>
              <p>{entry.excerpt}</p>
              <div className={s.stamp}>
                <div>
                  <time dateTime={entry.date}>Veröffentlicht am {date.format(new Date(entry.date))}</time>
                  {entry.updated && <time dateTime={entry.updated}>Aktualisiert am {date.format(new Date(entry.updated))}</time>}
                </div>
                <span>{entry.readingTime} <ArrowUpRight size={16} aria-hidden="true" /></span></div>
            </div>
          </Link>
        </article>;
      })}
    </div>
  </section>;
}

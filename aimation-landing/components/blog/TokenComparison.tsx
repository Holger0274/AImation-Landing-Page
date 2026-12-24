import samples from '@/public/belege/architektur/tokenvergleich.json';
import s from './engineering-article.module.css';

export default function TokenComparison() {
  const { akte, auswahl } = samples;
  return <figure className={s.tokenComparison}>
    <figcaption>Gleicher Auftrag, {akte.tokens - auswahl.tokens} Eingabetokens weniger</figcaption>
    {[{ name: 'Gesamte Projektakte', sample: akte }, { name: 'Nur Regel K17', sample: auswahl }].map(({ name, sample }) => (
      <details key={name}>
        <summary>
          <span>{name}</span><strong>{sample.tokens} Tokens</strong>
          <span aria-hidden="true" className={s.tokenBar} style={{ width: sample.tokens / akte.tokens * 100 + '%' }} />
        </summary>
        {sample.text.split('\n\n').map((text, i) => <p key={i}>{text}</p>)}
      </details>
    ))}
    <small>Öffnen Sie die Zeilen, um die Eingabetexte zu vergleichen. Fiktive Daten, lokal gezählt mit {samples.tokenizer}.</small>
  </figure>;
}

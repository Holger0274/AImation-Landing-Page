'use client';

import { useEffect, useState } from 'react';
import { PlateSteps } from './PlateSteps';
import { boreChange, leverGap, leverSvg, plateSvg } from '@/lib/data/geometry-model';
import type { GeometryKey } from '@/lib/data/geometry-articles';
import s from './geometry-lab.module.css';

function mm(n: number) {
  return n.toFixed(2).replace('.', ',');
}

const contact = 45 - Math.asin(14 / 60) * 180 / Math.PI;

export default function GeometryLab({ kind }: { kind: GeometryKey }) {
  const bore = kind === 'bore';
  const [value, setValue] = useState(bore ? 4 : 0);
  const [radius, setRadius] = useState(60);
  const [step, setStep] = useState(0);
  const [decision, setDecision] = useState('');
  const [moving, setMoving] = useState(false);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (!moving) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMoving(false);
      return;
    }
    const start = performance.now();
    let frame: number;
    function tick(time: number) {
      const t = Math.min(1, Math.max(0, (time - start) / 1400));
      setPosition(contact * t);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setMoving(false);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [moving]);

  function check(choice: string) {
    setDecision(choice);
    setPosition(0);
    setValue(contact);
    setRadius(60);
    setMoving(true);
  }

  if (bore && step < 2) return <PlateSteps step={step} choose={setStep} />;
  if (!bore && !decision) return <div className={s.quiz}>
    <div className={s.views}>{[0, 30, 60, 90].map(angle =>
      <figure key={angle}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(leverSvg(angle, 60))} alt={`Draufsicht auf Hebel und Stift bei ${angle} Grad`} width={640} height={460} />
        <figcaption><strong>{angle}°</strong><span>{mm(leverGap(angle, 60))} mm Luft</span></figcaption>
      </figure>)}</div>
    <div className={s.choice}>
      <strong>Wie entscheiden Sie?</strong>
      <div className={s.options}>
        <button type="button" onClick={() => check('release')}>Freigeben</button>
        <button type="button" onClick={() => check('review')}>Noch einmal prüfen</button>
      </div>
    </div>
    <noscript>Die Auswertung und die Kontaktwinkel stehen im Text unter den vier Ansichten.</noscript>
  </div>;

  const touching = !bore && value === contact && radius === 60;
  const gap = bore || touching ? 0 : leverGap(value, radius);
  const collision = gap < 0;
  const max = bore ? 8 : 90;
  const unit = bore ? ' mm' : '°';
  const change = bore ? mm(boreChange(value)) + ' mm³' : '';
  const src = bore ? plateSvg(value) : leverSvg(moving ? position : value, radius);
  const shown = moving ? position : value;
  const label = Number.isInteger(shown) ? String(shown) : shown.toFixed(1).replace('.', ',');
  const alt = bore ? `Platte von oben. Obere rechte Bohrung um ${value} mm nach rechts versetzt. Jeweils ${change} hinzugefügt und entfernt.`
    : `Hebel bei ${label}°. Stift in ${radius} mm Achsabstand. ${collision ? 'Kollision' : mm(gap) + ' mm Abstand'}.`;
  const result = bore ? (value ? 'Gleiches Volumen, anderes Lochbild' : 'Beide Modelle sind deckungsgleich')
    : moving ? 'Der Hebel schwenkt …' : touching ? 'Bei 31,5° liegt der Hebel an'
    : (collision ? 'Der Stift blockiert den Hebel' : mm(gap) + ' mm Luft in dieser Stellung');
  const detail = bore ? (value ? 'Die beiden Änderungen heben sich nur in der Summe auf.' : 'Die Bohrung sitzt an ihrer ursprünglichen Position.')
    : moving ? 'Der Stift steht fest.' : touching ?
      (decision === 'release' ? 'Mit der Freigabe wäre die Kollision unentdeckt geblieben. ' : 'Die zusätzliche Prüfung hat sich gelohnt. ') +
      'Die vier Bilder lassen den entscheidenden Abschnitt aus. Wählen Sie 45° für die rechnerische Überdeckung oder versetzen Sie den Stift auf 100 mm.'
    : radius === 100 ? 'Die engste Stelle liegt bei 45°. Dort bleiben 6 mm Luft.'
    : collision ? 'Die Schraffur markiert den Stift. Von 0° aus endet der reale Weg schon bei rund 31,5°.'
    : value > 58 ? 'Diese Stellung ist frei. Von 0° aus ist sie wegen des Stifts unerreichbar.'
    : 'Ab rund 31,5° versperrt der Stift den Weg.';

  return <div className={s.lab}>
    <div className={s.drawing}>
      {/* The drawing is generated locally for the chosen dimensions. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src)} alt={alt} width={640} height={460} />
    </div>
    <div className={s.controls}>
      <label htmlFor={kind + '-range'}>{bore ? 'Versatz nach rechts' : 'Winkel des Hebels'}
        <strong>{label}{unit}</strong>
      </label>
      <input id={kind + '-range'} min={0} max={max} step={bore ? 1 : 0.1} type="range" disabled={moving} value={Number(shown.toFixed(1))}
        aria-valuetext={label + (bore ? ' Millimeter' : ' Grad')}
        onChange={event => setValue(event.currentTarget.valueAsNumber)} />
      <div className={s.options} role="group" aria-label={bore ? 'Versatz wählen' : 'Winkel wählen'}>
        {(bore ? [0,4,8] : [0,30,45,60,90]).map(n =>
          <button type="button" disabled={moving} aria-pressed={value === n} onClick={() => setValue(n)} key={n}>{n}{unit}</button>)}
      </div>
      {!bore && <>
        <p className={s.caption}>Stiftmitte zur Drehachse</p>
        <div className={s.options} role="group" aria-label="Stiftposition wählen">
          {[60,100].map(n => <button key={n} type="button" disabled={moving} aria-pressed={radius === n} onClick={() => { setRadius(n); if (value === contact) setValue(45); }}>{n} mm</button>)}
        </div>
      </>}
      <div className={s.result} aria-live="polite" aria-atomic="true">
        <h3 className={collision ? s.alert : undefined}>{result}</h3>
        {bore && <dl>
          <div><dt>Hinzugefügt</dt><dd>{change}</dd></div>
          <div><dt>Entfernt</dt><dd>{change}</dd></div>
          <div><dt>Volumendifferenz</dt><dd>0 mm³</dd></div>
        </dl>}
        <p>{detail}</p>
      </div>
      {bore ? <button className={s.back} type="button" onClick={() => setStep(0)}>← Zur Zeichnung</button>
        : <button className={s.back} type="button" onClick={() => { setMoving(false); setDecision(''); }}>← Noch einmal entscheiden</button>}
    </div>
  </div>;
}

import Image from 'next/image';
import s from './TrainingSketches.module.css';

// Original chalk drawings from the workshop. Paths use the artwork's own coordinates.
export function ExerciseSketch({ step }: { step: number }) {
  const success = step === 2;
  return <div aria-hidden="true" className={s.sketch} data-sketch={success ? 'target' : step ? 'review' : 'question'}>
    {success ? <>
      <Image src="/images/schulungen/treffer-skizze.png" alt="" width={1056} height={769} sizes="(max-width: 480px) 118px, 185px" loading="eager" />
      <svg viewBox="0 0 1056 769">
        <circle className={s.ring} cx="785" cy="292" r="52" strokeWidth="13"/>
        <path className={s.trace} pathLength="1" strokeWidth="16" d="M398 82l10 32 29 -41 47 -46" />
        <path className={s.rays} strokeWidth="10" d="m532 221 -10 -67 m55 48 22 -61 m16 88 47 -32" />
      </svg>
    </> : <>
      <Image src="/images/schulungen/chat-skizze.png" alt="" width={1236} height={1314} sizes="(max-width: 480px) 110px, 155px" priority />
      <svg key={step} viewBox="0 0 460 489">
        {step === 0 ? <>
          <path className={s.trace} pathLength="1" strokeWidth="10" d="M310 89C308 61 372 67 358 90C354 98 333 97 334 113" />
          <path className={s.dot} strokeWidth="11" d="M334 132l1 -1" />
        </> : <g className={s.search} strokeWidth="8">
          <path className={s.trace} pathLength="1" d="M336 71c-29 -14 -48 32 -17 43c29 8 44 -32 17 -43M344 109l28 24" />
          <path className={s.dot} strokeWidth="4" d="M316 90q1 -8 10 -10"/>
        </g>}
        <path className={s.message} pathLength="1" strokeWidth="6" d="M105 254l46 -9m-43 20 24 -4"/>
        <path className={s.reply} pathLength="1" strokeWidth="6" d="M190 292l40 -9"/>
      </svg>
    </>}
  </div>;
}

export function QuestionBoard() {
  return <div className={s.board} aria-hidden="true">
    <Image src="/images/schulungen/fragen-skizze.png" alt="" width={1019} height={1002} sizes="(max-width: 900px) 120px, 280px"/>
    <svg viewBox="0 0 460 452" strokeWidth="5">
      <path pathLength="1" d="M102 164C58 138 77 82 128 89C174 94 157 166 110 164L95 158" />
      <path pathLength="1" d="M137 262l5 4 14 -14"/>
      <path pathLength="1" d="M223 282q16 -12 32 -6l-24 8" />
    </svg>
  </div>;
}

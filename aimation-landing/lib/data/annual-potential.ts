import { estimate, exampleMinutes, exampleRate, exampleVariants } from './shaft-trial';

export const categories = [
  ['Wellen', 'Shafts'],
  ['Kunststoffgehäuse', 'Plastic housings'],
  ['Leiterplatten', 'Circuit boards'],
  ['Zahnräder', 'Gears'],
  ['Weitere Bauteile', 'Other parts'],
] as const;

export const initialRows = categories.map((_, i) => i === 0
  ? { count: String(exampleVariants), before: String(estimate), after: String(exampleMinutes) }
  : { count: '', before: '', after: '' });

type Row = typeof initialRows[number];
export const initialRate = String(exampleRate);

function minutesOrCount(text: string) {
  return text.trim() !== '' && Number.isInteger(+text) && +text >= 0 && +text <= 100000;
}
function euros(text: string) {
  const cents = +text * 100;
  return text.trim() !== '' && +text >= 0 && +text <= 10000000 && Math.abs(cents - Math.round(cents)) < 0.000001;
}

// Sum signed minutes first. An unfavourable case reduces the portfolio total.
// Blank component groups carry no assumptions about AI performance.
export function annualPotential(rows: Row[], rate: string, cost: string) {
  if (!euros(rate) || +rate > 100000 || !euros(cost)) return null;
  let minutes = 0;
  let variants = 0;
  for (const { count, before, after } of rows) {
    if (!count && !before && !after) continue;
    if (!minutesOrCount(count)) return null;
    if (+count === 0) continue;
    if (!minutesOrCount(before) || !minutesOrCount(after)) return null;
    variants += +count;
    minutes += +count * (+before - +after);
  }
  const value = Math.round(minutes * Math.round(+rate * 100) / 60) / 100;
  return { variants, minutes, value, net: Math.round((value - +cost) * 100) / 100 };
}

// AImation Firmenvorstellung DE, 18.12.2026, Folien 4 und 5.
// Elapsed time in minutes. The estimate includes review, the timed run excludes it.
export const shaftTrial = {
  date: '2026-11-29',
  model: 4, drawing: 21,
  manualModel: 120, manualDrawing: 300,
} as const;

export const runtime = shaftTrial.model + shaftTrial.drawing;
export const estimate = shaftTrial.manualModel + shaftTrial.manualDrawing;
// Scenario inputs, not measured parts of the timed run.
export const reviewEstimate = 20;
export const exampleRate = 100;
export const exampleMinutes = runtime + reviewEstimate;
export const timeValue = (estimate - exampleMinutes) * exampleRate / 60;
export const exampleVariants = 100;
export const manualHours = estimate * exampleVariants / 60;
export const assistedHours = exampleMinutes * exampleVariants / 60;
export const exampleHours = manualHours - assistedHours;
export const exampleAnnualValue = exampleVariants * timeValue;

// Only round the headline. All comparisons use the original minutes.
export function timeHeadline(en: boolean) {
  const minutes = estimate - exampleMinutes;
  const halves = Math.round(minutes / 30);
  const hours = Math.floor(halves / 2) + (halves % 2 ? '½' : '');
  const prefix = minutes === halves * 30 ? '' : minutes < halves * 30
    ? (en ? 'Nearly ' : 'Knapp ') : (en ? 'Over ' : 'Über ');
  return prefix + hours + (en ? ' hours' : ' Stunden');
}
export function relativeSaving(extraMinutes: number, baseline: number = estimate) {
  return 100 * (baseline - runtime - extraMinutes) / baseline;
}

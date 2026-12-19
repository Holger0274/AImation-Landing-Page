// AImation Firmenvorstellung DE, 18.12.2026, Folien 4 und 5.
// Elapsed time in minutes. The estimate includes review, the timed run excludes it.
export const shaftTrial = {
  date: '2026-11-29',
  model: 4, drawing: 21,
  manualModel: 120, manualDrawing: 300,
} as const;

export const runtime = shaftTrial.model + shaftTrial.drawing;
export const estimate = shaftTrial.manualModel + shaftTrial.manualDrawing;
export const extraMinutesFor90 = estimate / 10 - runtime;
export function relativeSaving(extraMinutes: number) {
  return 100 * (estimate - runtime - extraMinutes) / estimate;
}

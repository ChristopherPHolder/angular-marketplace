/**
 * A color from bad (0) over fair to good (1), made of those of the market. Use
 * it as a line or a tint behind text, never as the only thing that says it.
 */
export function colorBetween(share: number): string {
  const at = Math.min(1, Math.max(0, share));
  const [from, to] = at < 0.5 ? ['danger', 'warning'] : ['warning', 'success'];
  const percent = Math.round((at < 0.5 ? at : at - 0.5) * 200);
  return `color-mix(in oklab, var(--color-${from}), var(--color-${to}) ${percent}%)`;
}

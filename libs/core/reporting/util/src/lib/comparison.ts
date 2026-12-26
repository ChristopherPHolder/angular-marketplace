export interface Comparison {
  readonly difference: number;
  /** 0.25 is a quarter more. Unknown when there was nothing before. */
  readonly share: number | undefined;
  readonly direction: 'up' | 'down' | 'same';
}

export function compareWith(now: number, before: number): Comparison {
  const difference = now - before;
  const isKnown = before !== 0 || difference === 0;
  return {
    difference,
    share: isKnown ? difference / (Math.abs(before) || 1) : undefined,
    direction: difference === 0 ? 'same' : difference > 0 ? 'up' : 'down',
  };
}

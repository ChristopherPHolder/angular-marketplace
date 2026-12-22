export interface Comparison {
  readonly difference: number;
  /** 0.25 is a quarter more. Unknown when there was nothing before. */
  readonly share: number | undefined;
  readonly direction: 'up' | 'down' | 'same';
}

export function compareWith(now: number, before: number): Comparison {
  const difference = now - before;
  return {
    difference,
    share: before === 0 ? undefined : difference / Math.abs(before),
    direction: difference === 0 ? 'same' : difference > 0 ? 'up' : 'down',
  };
}

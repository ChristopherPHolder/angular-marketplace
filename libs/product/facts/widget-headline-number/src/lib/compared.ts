/** How a number compares to what is usual. */
export interface Compared {
  /** In whole percent, never below 0. */
  readonly percent: number;
  readonly direction: 'more' | 'less' | 'same';
  readonly isGood: boolean | undefined;
}

/** What is only a little different isn't worth a word. */
const SAME_WITHIN = 3;

export function compare(
  value: number,
  usual: number,
  better: 'more' | 'less' | 'neither',
): Compared | undefined {
  if (!usual) return undefined;
  const change = Math.round((value / usual - 1) * 100);
  const percent = Math.abs(change);
  if (percent < SAME_WITHIN) {
    return { percent, direction: 'same', isGood: undefined };
  }
  const direction = change > 0 ? 'more' : 'less';
  return {
    percent,
    direction,
    isGood: better === 'neither' ? undefined : better === direction,
  };
}

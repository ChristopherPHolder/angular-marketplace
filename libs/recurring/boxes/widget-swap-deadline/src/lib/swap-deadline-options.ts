/** What a market can choose about this widget. */
export interface SwapDeadlineOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SWAP_DEADLINE_DEFAULTS: SwapDeadlineOptions = {
  title: 'Time left to swap',
  link: 'Change the box',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSwapDeadlineOptions(
  options: Partial<SwapDeadlineOptions> = {},
): SwapDeadlineOptions {
  return { ...SWAP_DEADLINE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface NextSendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_SEND_DEFAULTS: NextSendOptions = {
  title: 'Next to send',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNextSendOptions(
  options: Partial<NextSendOptions> = {},
): NextSendOptions {
  const chosen = { ...NEXT_SEND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

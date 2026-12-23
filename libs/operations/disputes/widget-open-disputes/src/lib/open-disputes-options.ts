/** What a market can choose about this widget. */
export interface OpenDisputesOptions {
  readonly title: string;
  /** How many of them to show. The number above always counts all. */
  readonly howMany: number;
}

export const OPEN_DISPUTES_DEFAULTS: OpenDisputesOptions = {
  title: 'Disputes for us to decide',
  howMany: 3,
};

export function readOpenDisputesOptions(
  options: Partial<OpenDisputesOptions> = {},
): OpenDisputesOptions {
  const chosen = { ...OPEN_DISPUTES_DEFAULTS, ...options };
  return { ...chosen, howMany: Math.min(10, Math.max(1, chosen.howMany)) };
}

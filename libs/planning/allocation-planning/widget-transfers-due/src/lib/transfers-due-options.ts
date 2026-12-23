/** What a market can choose about this widget. */
export interface TransfersDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRANSFERS_DUE_DEFAULTS: TransfersDueOptions = {
  title: 'Waiting to be checked',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTransfersDueOptions(
  options: Partial<TransfersDueOptions> = {},
): TransfersDueOptions {
  const chosen = { ...TRANSFERS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

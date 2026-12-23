/** What a market can choose about this widget. */
export interface DisposalShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISPOSAL_SHARE_DEFAULTS: DisposalShareOptions = {
  title: 'Retired after inspection',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDisposalShareOptions(
  options: Partial<DisposalShareOptions> = {},
): DisposalShareOptions {
  return { ...DISPOSAL_SHARE_DEFAULTS, ...options };
}

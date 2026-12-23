/** What a market can choose about this widget. */
export interface ApprovedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const APPROVED_SHARE_DEFAULTS: ApprovedShareOptions = {
  title: 'Approved suppliers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readApprovedShareOptions(
  options: Partial<ApprovedShareOptions> = {},
): ApprovedShareOptions {
  return { ...APPROVED_SHARE_DEFAULTS, ...options };
}

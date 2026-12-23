/** What a market can choose about this widget. */
export interface BranchCardOptions {
  readonly store: string;
  readonly label: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BRANCH_CARD_DEFAULTS: BranchCardOptions = {
  store: '',
  label: 'All stores',
  link: '',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBranchCardOptions(
  options: Partial<BranchCardOptions> = {},
): BranchCardOptions {
  return { ...BRANCH_CARD_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface RiskyChangesOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const RISKY_CHANGES_DEFAULTS: RiskyChangesOptions = {
  title: 'Check bank changes twice',
  text: 'Never change bank details from an email alone. Call a number you already know.',
  link: 'See suppliers',
  path: 'sourcing/supplier-changes',
  canClose: true,
};

/** Fills the gaps. */
export function readRiskyChangesOptions(
  options: Partial<RiskyChangesOptions> = {},
): RiskyChangesOptions {
  return { ...RISKY_CHANGES_DEFAULTS, ...options };
}

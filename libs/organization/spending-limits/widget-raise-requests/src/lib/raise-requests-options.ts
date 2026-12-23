/** What a market can choose about this widget. */
export interface RaiseRequestsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const RAISE_REQUESTS_DEFAULTS: RaiseRequestsOptions = {
  title: 'Need a higher limit?',
  text: 'Ask the owner of the budget before you split an order.',
  link: 'See budgets',
  path: 'organization/spending-limits',
  canClose: true,
};

/** Fills the gaps. */
export function readRaiseRequestsOptions(
  options: Partial<RaiseRequestsOptions> = {},
): RaiseRequestsOptions {
  return { ...RAISE_REQUESTS_DEFAULTS, ...options };
}

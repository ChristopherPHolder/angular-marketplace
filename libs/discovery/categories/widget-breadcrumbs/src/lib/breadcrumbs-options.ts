/** What a market can choose about this widget. */
export interface BreadcrumbsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BREADCRUMBS_DEFAULTS: BreadcrumbsOptions = {
  title: 'You are here',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBreadcrumbsOptions(
  options: Partial<BreadcrumbsOptions> = {},
): BreadcrumbsOptions {
  return { ...BREADCRUMBS_DEFAULTS, ...options };
}

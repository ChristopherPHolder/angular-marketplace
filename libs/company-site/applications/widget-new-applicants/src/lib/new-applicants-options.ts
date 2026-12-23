/** What a market can choose about this widget. */
export interface NewApplicantsOptions {
  /** Without a title, the widget has none. */
  readonly title: string;
  /** How many people at most. */
  readonly count: number;
}

export const NEW_APPLICANTS_DEFAULTS: NewApplicantsOptions = {
  title: 'Who applied',
  count: 5,
};

/** Fills the gaps. */
export function readNewApplicantsOptions(
  options: Partial<NewApplicantsOptions> = {},
): NewApplicantsOptions {
  return { ...NEW_APPLICANTS_DEFAULTS, ...options };
}

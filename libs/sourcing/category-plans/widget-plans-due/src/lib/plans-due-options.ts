/** What a market can choose about this widget. */
export interface PlansDueOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PLANS_DUE_DEFAULTS: PlansDueOptions = {
  title: 'Next plan is due',
  link: 'Open the plan',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPlansDueOptions(
  options: Partial<PlansDueOptions> = {},
): PlansDueOptions {
  return { ...PLANS_DUE_DEFAULTS, ...options };
}

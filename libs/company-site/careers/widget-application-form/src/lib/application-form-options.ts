/** What a market can choose about this widget. */
export interface ApplicationFormOptions {
  /** Everybody hears from the company within so many days. */
  readonly answerDays: number;
  /** What happens to what somebody sends. */
  readonly promise: string;
}

export const APPLICATION_FORM_DEFAULTS: ApplicationFormOptions = {
  answerDays: 10,
  promise:
    'Only people who decide about this job read it. We delete it six months later, or right away when you ask us to.',
};

/** Fills the gaps. */
export function readApplicationFormOptions(
  options: Partial<ApplicationFormOptions> = {},
): ApplicationFormOptions {
  return { ...APPLICATION_FORM_DEFAULTS, ...options };
}

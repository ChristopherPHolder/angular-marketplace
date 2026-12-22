/** What a market can choose about this widget. */
export interface SecurityCheckOptions {
  readonly title: string;
  /** What to do for somebody whose account is as safe as it gets. */
  readonly whenDone: 'say' | 'hide';
}

export const SECURITY_CHECK_DEFAULTS: SecurityCheckOptions = {
  title: 'How safe your account is',
  whenDone: 'say',
};

/** Fills the gaps. */
export function readSecurityCheckOptions(
  options: Partial<SecurityCheckOptions> = {},
): SecurityCheckOptions {
  return { ...SECURITY_CHECK_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface AuditCoverageOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AUDIT_COVERAGE_DEFAULTS: AuditCoverageOptions = {
  title: 'Bills checked',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAuditCoverageOptions(
  options: Partial<AuditCoverageOptions> = {},
): AuditCoverageOptions {
  return { ...AUDIT_COVERAGE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface NextAuditOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_AUDIT_DEFAULTS: NextAuditOptions = {
  title: 'Next audit',
  link: 'See what to prepare',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextAuditOptions(
  options: Partial<NextAuditOptions> = {},
): NextAuditOptions {
  return { ...NEXT_AUDIT_DEFAULTS, ...options };
}

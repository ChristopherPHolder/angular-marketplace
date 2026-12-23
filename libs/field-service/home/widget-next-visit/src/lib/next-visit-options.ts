/** What a market can choose about this widget. */
export interface NextVisitOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_VISIT_DEFAULTS: NextVisitOptions = {
  title: 'Next visit',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextVisitOptions(
  options: Partial<NextVisitOptions> = {},
): NextVisitOptions {
  return { ...NEXT_VISIT_DEFAULTS, ...options };
}

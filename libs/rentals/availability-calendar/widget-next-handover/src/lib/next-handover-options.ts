/** What a market can choose about this widget. */
export interface NextHandoverOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_HANDOVER_DEFAULTS: NextHandoverOptions = {
  title: 'Next handover',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextHandoverOptions(
  options: Partial<NextHandoverOptions> = {},
): NextHandoverOptions {
  return { ...NEXT_HANDOVER_DEFAULTS, ...options };
}

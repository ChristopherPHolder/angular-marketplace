/** What a market can choose about this widget. */
export interface DueServiceOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_SERVICE_DEFAULTS: DueServiceOptions = {
  title: 'Next preventive service',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueServiceOptions(
  options: Partial<DueServiceOptions> = {},
): DueServiceOptions {
  return { ...DUE_SERVICE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface WorkaroundOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORKAROUND_DEFAULTS: WorkaroundOptions = {
  title: 'Known problem',
  link: 'Open known problem',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWorkaroundOptions(
  options: Partial<WorkaroundOptions> = {},
): WorkaroundOptions {
  return { ...WORKAROUND_DEFAULTS, ...options };
}

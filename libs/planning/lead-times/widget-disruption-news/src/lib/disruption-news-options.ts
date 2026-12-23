/** What a market can choose about this widget. */
export interface DisruptionNewsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISRUPTION_NEWS_DEFAULTS: DisruptionNewsOptions = {
  title: 'Latest disruption',
  link: 'Open latest disruption',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDisruptionNewsOptions(
  options: Partial<DisruptionNewsOptions> = {},
): DisruptionNewsOptions {
  return { ...DISRUPTION_NEWS_DEFAULTS, ...options };
}

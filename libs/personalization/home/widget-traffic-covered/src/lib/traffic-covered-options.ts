/** One line in the studio. */
export interface TrafficCoveredPart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface TrafficCoveredOptions {
  readonly title: string;
  readonly parts: readonly TrafficCoveredPart[];
}

export const TRAFFIC_COVERED_DEFAULTS: TrafficCoveredOptions = {
  title: 'Traffic covered',
  parts: [
    {
      name: 'Front page',
      share: 92,
      text: 'Nearly every visit',
    },
    {
      name: 'Category pages',
      share: 61,
      text: 'Where enough is known',
    },
    {
      name: 'Checkout',
      share: 18,
      text: 'Kept plain on purpose',
    },
  ],
};

/** Fills the gaps. */
export function readTrafficCoveredOptions(
  options: Partial<TrafficCoveredOptions> = {},
): TrafficCoveredOptions {
  return { ...TRAFFIC_COVERED_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface InspectorPaceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const INSPECTOR_PACE_DEFAULTS: InspectorPaceOptions = {
  title: 'Inspected',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readInspectorPaceOptions(
  options: Partial<InspectorPaceOptions> = {},
): InspectorPaceOptions {
  return { ...INSPECTOR_PACE_DEFAULTS, ...options };
}

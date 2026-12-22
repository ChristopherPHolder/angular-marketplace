/** What a market can choose about this widget. */
export interface LocationPickerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOCATION_PICKER_DEFAULTS: LocationPickerOptions = {
  title: 'Look around one of your places',
  count: 12,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLocationPickerOptions(
  options: Partial<LocationPickerOptions> = {},
): LocationPickerOptions {
  const chosen = { ...LOCATION_PICKER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(50, Math.max(1, chosen.count)),
  };
}

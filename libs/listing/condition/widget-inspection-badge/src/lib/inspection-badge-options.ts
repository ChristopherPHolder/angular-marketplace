/** What a market can choose about this widget. */
export interface InspectionBadgeOptions {
  readonly title: string;
  readonly attribute: string;
}

export const INSPECTION_BADGE_DEFAULTS: InspectionBadgeOptions = {
  title: 'Inspected',
  attribute: 'checks',
};

/** Fills the gaps. */
export function readInspectionBadgeOptions(
  options: Partial<InspectionBadgeOptions> = {},
): InspectionBadgeOptions {
  return { ...INSPECTION_BADGE_DEFAULTS, ...options };
}

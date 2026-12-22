/** What a market can choose about this widget. */
export interface OwnershipTimelineOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OWNERSHIP_TIMELINE_DEFAULTS: OwnershipTimelineOptions = {
  title: 'Who had it before',
  attribute: 'ownership',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readOwnershipTimelineOptions(
  options: Partial<OwnershipTimelineOptions> = {},
): OwnershipTimelineOptions {
  return { ...OWNERSHIP_TIMELINE_DEFAULTS, ...options };
}

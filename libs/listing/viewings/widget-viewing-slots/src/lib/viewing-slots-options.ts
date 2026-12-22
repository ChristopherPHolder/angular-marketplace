/** What a market can choose about this widget. */
export interface ViewingSlotsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIEWING_SLOTS_DEFAULTS: ViewingSlotsOptions = {
  title: 'Come and see it',
  attribute: 'viewing-times',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readViewingSlotsOptions(
  options: Partial<ViewingSlotsOptions> = {},
): ViewingSlotsOptions {
  return { ...VIEWING_SLOTS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface ServiceAreaOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SERVICE_AREA_DEFAULTS: ServiceAreaOptions = {
  title: 'Where we come to',
  attribute: 'service-area',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readServiceAreaOptions(
  options: Partial<ServiceAreaOptions> = {},
): ServiceAreaOptions {
  return { ...SERVICE_AREA_DEFAULTS, ...options };
}

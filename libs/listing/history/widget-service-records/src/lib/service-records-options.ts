/** What a market can choose about this widget. */
export interface ServiceRecordsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SERVICE_RECORDS_DEFAULTS: ServiceRecordsOptions = {
  title: 'Service history',
  attribute: 'service-history',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readServiceRecordsOptions(
  options: Partial<ServiceRecordsOptions> = {},
): ServiceRecordsOptions {
  return { ...SERVICE_RECORDS_DEFAULTS, ...options };
}

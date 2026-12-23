/** One line in the studio. */
export interface RequestTypesRecord {
  readonly name: string;
  readonly days: number;
  readonly who: string;
}

/** What a market can choose about this widget. */
export interface RequestTypesOptions {
  readonly title: string;
  readonly rows: readonly RequestTypesRecord[];
}

export const REQUEST_TYPES_DEFAULTS: RequestTypesOptions = {
  title: 'Kinds of requests',
  rows: [
    {
      name: 'New supplier',
      days: 10,
      who: 'Purchasing',
    },
    {
      name: 'Software',
      days: 5,
      who: 'IT and purchasing',
    },
    {
      name: 'Service',
      days: 7,
      who: 'Purchasing',
    },
  ],
};

/** Fills the gaps. */
export function readRequestTypesOptions(
  options: Partial<RequestTypesOptions> = {},
): RequestTypesOptions {
  return { ...REQUEST_TYPES_DEFAULTS, ...options };
}

/** One line in the studio. */
export interface RequestsOpenRecord {
  readonly authority: string;
  readonly about: string;
  readonly due: string;
}

/** What a market can choose about this widget. */
export interface RequestsOpenOptions {
  readonly title: string;
  readonly rows: readonly RequestsOpenRecord[];
}

export const REQUESTS_OPEN_DEFAULTS: RequestsOpenOptions = {
  title: 'Requests from authorities',
  rows: [
    {
      authority: 'Market surveillance',
      about: 'A listed toy',
      due: '5 January',
    },
    {
      authority: 'Police',
      about: 'An account',
      due: '29 December',
    },
    {
      authority: 'Tax office',
      about: 'Seller turnover',
      due: '12 January',
    },
  ],
};

/** Fills the gaps. */
export function readRequestsOpenOptions(
  options: Partial<RequestsOpenOptions> = {},
): RequestsOpenOptions {
  return { ...REQUESTS_OPEN_DEFAULTS, ...options };
}

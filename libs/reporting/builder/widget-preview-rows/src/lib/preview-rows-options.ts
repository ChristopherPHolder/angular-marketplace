/** One line in the studio. */
export interface PreviewRowsRecord {
  readonly region: string;
  readonly orders: string;
  readonly revenue: string;
}

/** What a market can choose about this widget. */
export interface PreviewRowsOptions {
  readonly title: string;
  readonly rows: readonly PreviewRowsRecord[];
}

export const PREVIEW_ROWS_DEFAULTS: PreviewRowsOptions = {
  title: 'Preview',
  rows: [
    {
      region: 'North',
      orders: '1,204',
      revenue: '€58,200',
    },
    {
      region: 'South',
      orders: '987',
      revenue: '€44,900',
    },
    {
      region: 'West',
      orders: '1,530',
      revenue: '€71,300',
    },
    {
      region: 'East',
      orders: '640',
      revenue: '€28,100',
    },
  ],
};

/** Fills the gaps. */
export function readPreviewRowsOptions(
  options: Partial<PreviewRowsOptions> = {},
): PreviewRowsOptions {
  return { ...PREVIEW_ROWS_DEFAULTS, ...options };
}

/** One line in the studio. */
export interface FileSizeAlertPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface FileSizeAlertOptions {
  readonly title: string;
  readonly rows: readonly FileSizeAlertPoint[];
}

export const FILE_SIZE_ALERT_DEFAULTS: FileSizeAlertOptions = {
  title: 'File sizes',
  rows: [
    {
      label: 'Monday',
      value: 42,
    },
    {
      label: 'Tuesday',
      value: 43,
    },
    {
      label: 'Wednesday',
      value: 41,
    },
    {
      label: 'Thursday',
      value: 12,
    },
    {
      label: 'Friday',
      value: 44,
    },
  ],
};

/** Fills the gaps. */
export function readFileSizeAlertOptions(
  options: Partial<FileSizeAlertOptions> = {},
): FileSizeAlertOptions {
  return { ...FILE_SIZE_ALERT_DEFAULTS, ...options };
}

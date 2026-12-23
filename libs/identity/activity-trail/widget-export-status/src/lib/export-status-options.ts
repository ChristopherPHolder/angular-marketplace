/** What a market can choose about this widget. */
export interface ExportStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPORT_STATUS_DEFAULTS: ExportStatusOptions = {
  title: 'Exports ready',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExportStatusOptions(
  options: Partial<ExportStatusOptions> = {},
): ExportStatusOptions {
  return { ...EXPORT_STATUS_DEFAULTS, ...options };
}

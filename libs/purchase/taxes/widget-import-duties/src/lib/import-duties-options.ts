/** What a market can choose about this widget. */
export interface ImportDutiesOptions {
  readonly title: string;
  readonly value: number;
  readonly delivery: number;
  readonly duty: number;
  readonly rate: number;
}

export const IMPORT_DUTIES_DEFAULTS: ImportDutiesOptions = {
  title: 'Does it come from abroad?',
  value: 400,
  delivery: 25,
  duty: 4,
  rate: 19,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readImportDutiesOptions(
  options: Partial<ImportDutiesOptions> = {},
): ImportDutiesOptions {
  const chosen = { ...IMPORT_DUTIES_DEFAULTS, ...options };
  return {
    ...chosen,
    value: Math.min(5000, Math.max(10, chosen.value)),
    delivery: Math.min(500, Math.max(0, chosen.delivery)),
    duty: Math.min(20, Math.max(0, chosen.duty)),
    rate: Math.min(27, Math.max(0, chosen.rate)),
  };
}

/** What a market can choose about this widget. */
export interface UploadStateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPLOAD_STATE_DEFAULTS: UploadStateOptions = {
  title: 'Uploads by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUploadStateOptions(
  options: Partial<UploadStateOptions> = {},
): UploadStateOptions {
  const chosen = { ...UPLOAD_STATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

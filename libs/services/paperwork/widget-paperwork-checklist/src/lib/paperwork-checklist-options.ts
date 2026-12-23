/** What a market can choose about this widget. */
export interface PaperworkChecklistOptions {
  readonly title: string;
  /** The id of one of `PAPERWORK_JOBS`. */
  readonly job: string;
}

export function readPaperworkChecklistOptions(
  options: Partial<PaperworkChecklistOptions> = {},
): PaperworkChecklistOptions {
  return {
    title: 'What you need after you bought it',
    job: 'change-owner',
    ...options,
  };
}

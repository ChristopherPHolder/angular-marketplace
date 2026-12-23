/** What a market can choose about this widget. */
export interface WorkshopLoadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORKSHOP_LOAD_DEFAULTS: WorkshopLoadOptions = {
  title: 'Workshop load',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWorkshopLoadOptions(
  options: Partial<WorkshopLoadOptions> = {},
): WorkshopLoadOptions {
  const chosen = { ...WORKSHOP_LOAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

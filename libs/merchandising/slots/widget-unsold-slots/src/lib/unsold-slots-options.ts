/** What a market can choose about this widget. */
export interface UnsoldSlotsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSOLD_SLOTS_DEFAULTS: UnsoldSlotsOptions = {
  title: 'Slots still free',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnsoldSlotsOptions(
  options: Partial<UnsoldSlotsOptions> = {},
): UnsoldSlotsOptions {
  const chosen = { ...UNSOLD_SLOTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

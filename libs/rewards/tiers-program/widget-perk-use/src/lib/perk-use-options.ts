/** What a market can choose about this widget. */
export interface PerkUseOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERK_USE_DEFAULTS: PerkUseOptions = {
  title: 'Perks in use',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPerkUseOptions(
  options: Partial<PerkUseOptions> = {},
): PerkUseOptions {
  return { ...PERK_USE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface WhatItSavesOptions {
  readonly title: string;
  readonly saved: number;
  readonly price: number;
  readonly years: number;
}

export const WHAT_IT_SAVES_DEFAULTS: WhatItSavesOptions = {
  title: 'What it saves',
  saved: 150,
  price: 0.35,
  years: 8,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWhatItSavesOptions(
  options: Partial<WhatItSavesOptions> = {},
): WhatItSavesOptions {
  const chosen = { ...WHAT_IT_SAVES_DEFAULTS, ...options };
  return {
    ...chosen,
    saved: Math.min(2000, Math.max(0, chosen.saved)),
    price: Math.min(2, Math.max(0.05, chosen.price)),
    years: Math.min(25, Math.max(1, chosen.years)),
  };
}

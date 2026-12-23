/** What a market can choose about this widget. */
export interface WhatIsNearbyOptions {
  readonly title: string;
  readonly radius: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WHAT_IS_NEARBY_DEFAULTS: WhatIsNearbyOptions = {
  title: 'What is nearby',
  radius: 500,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWhatIsNearbyOptions(
  options: Partial<WhatIsNearbyOptions> = {},
): WhatIsNearbyOptions {
  const chosen = { ...WHAT_IS_NEARBY_DEFAULTS, ...options };
  return {
    ...chosen,
    radius: Math.min(5000, Math.max(50, chosen.radius)),
  };
}

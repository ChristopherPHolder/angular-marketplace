/** What a market can choose about this widget. */
export interface WhatChangedOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const WHAT_CHANGED_DEFAULTS: WhatChangedOptions = {
  title: 'Revenue',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readWhatChangedOptions(
  options: Partial<WhatChangedOptions> = {},
): WhatChangedOptions {
  return { ...WHAT_CHANGED_DEFAULTS, ...options };
}

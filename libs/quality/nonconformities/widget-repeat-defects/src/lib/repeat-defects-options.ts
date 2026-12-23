/** What a market can choose about this widget. */
export interface RepeatDefectsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REPEAT_DEFECTS_DEFAULTS: RepeatDefectsOptions = {
  title: 'Repeat defects',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRepeatDefectsOptions(
  options: Partial<RepeatDefectsOptions> = {},
): RepeatDefectsOptions {
  const chosen = { ...REPEAT_DEFECTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

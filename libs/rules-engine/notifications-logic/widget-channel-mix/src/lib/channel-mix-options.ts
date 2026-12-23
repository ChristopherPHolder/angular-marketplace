/** What a market can choose about this widget. */
export interface ChannelMixOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANNEL_MIX_DEFAULTS: ChannelMixOptions = {
  title: 'Mix of channels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChannelMixOptions(
  options: Partial<ChannelMixOptions> = {},
): ChannelMixOptions {
  const chosen = { ...CHANNEL_MIX_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RunningCampaignsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_CAMPAIGNS_DEFAULTS: RunningCampaignsOptions = {
  title: 'Running campaigns',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningCampaignsOptions(
  options: Partial<RunningCampaignsOptions> = {},
): RunningCampaignsOptions {
  const chosen = { ...RUNNING_CAMPAIGNS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

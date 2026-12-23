/** What a market can choose about this widget. */
export interface HostsToTellOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HOSTS_TO_TELL_DEFAULTS: HostsToTellOptions = {
  title: 'Hosts to tell',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHostsToTellOptions(
  options: Partial<HostsToTellOptions> = {},
): HostsToTellOptions {
  const chosen = { ...HOSTS_TO_TELL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

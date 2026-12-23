/** What a market can choose about this widget. */
export interface ParticipantsOnlineOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PARTICIPANTS_ONLINE_DEFAULTS: ParticipantsOnlineOptions = {
  title: 'Bids by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readParticipantsOnlineOptions(
  options: Partial<ParticipantsOnlineOptions> = {},
): ParticipantsOnlineOptions {
  const chosen = { ...PARTICIPANTS_ONLINE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

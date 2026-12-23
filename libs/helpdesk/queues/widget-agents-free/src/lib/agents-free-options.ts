/** What a market can choose about this widget. */
export interface AgentsFreeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AGENTS_FREE_DEFAULTS: AgentsFreeOptions = {
  title: 'Teams that can help',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgentsFreeOptions(
  options: Partial<AgentsFreeOptions> = {},
): AgentsFreeOptions {
  const chosen = { ...AGENTS_FREE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

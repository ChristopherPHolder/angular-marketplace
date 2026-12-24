/** What a market can choose about this widget. */
export interface WayBackOptions {
  /** Answers that are a step of their own, from wide to narrow. Each finds what has the same ones up to there. */
  readonly attributes: readonly string[];
  /** Buttons at the end to tell others about it. */
  readonly share: readonly ('facebook' | 'x' | 'whatsapp')[];
}

export const WAY_BACK_DEFAULTS: WayBackOptions = {
  attributes: [],
  share: [],
};

/** Fills the gaps. */
export function readWayBackOptions(
  options: Partial<WayBackOptions> = {},
): WayBackOptions {
  return { ...WAY_BACK_DEFAULTS, ...options };
}

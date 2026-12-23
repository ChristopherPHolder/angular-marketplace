/** What a market can choose about this widget. */
export interface ResponseTargetOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESPONSE_TARGET_DEFAULTS: ResponseTargetOptions = {
  title: 'Promised service levels',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResponseTargetOptions(
  options: Partial<ResponseTargetOptions> = {},
): ResponseTargetOptions {
  const chosen = { ...RESPONSE_TARGET_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface LateInboundOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATE_INBOUND_DEFAULTS: LateInboundOptions = {
  title: 'Next delivery expected',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readLateInboundOptions(
  options: Partial<LateInboundOptions> = {},
): LateInboundOptions {
  return { ...LATE_INBOUND_DEFAULTS, ...options };
}

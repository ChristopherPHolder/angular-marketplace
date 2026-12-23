/** What a market can choose about this widget. */
export interface BlockedConversionsOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const BLOCKED_CONVERSIONS_DEFAULTS: BlockedConversionsOptions = {
  title: 'Some quotes can not be ordered',
  text: 'Check the credit limit and the delivery address before you convert.',
  link: 'See conversions',
  path: 'quoting/order-conversion',
  canClose: true,
};

/** Fills the gaps. */
export function readBlockedConversionsOptions(
  options: Partial<BlockedConversionsOptions> = {},
): BlockedConversionsOptions {
  return { ...BLOCKED_CONVERSIONS_DEFAULTS, ...options };
}

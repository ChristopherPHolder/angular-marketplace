/** What a market can choose about this widget. */
export interface MessageOpensOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MESSAGE_OPENS_DEFAULTS: MessageOpensOptions = {
  title: 'Messages read',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readMessageOpensOptions(
  options: Partial<MessageOpensOptions> = {},
): MessageOpensOptions {
  return { ...MESSAGE_OPENS_DEFAULTS, ...options };
}

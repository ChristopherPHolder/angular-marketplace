import { Options } from '@marketplace/core/configuration/util';

export interface ConversationOptions {
  /** Never a person's name when nobody is there. */
  readonly name: string;
  readonly orderFirst: boolean;
}

export const CONVERSATION_DEFAULTS: ConversationOptions = {
  name: 'Checkout assistant',
  orderFirst: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readConversationOptions({
  name,
  orderFirst,
}: Options): ConversationOptions {
  return {
    name:
      typeof name === 'string' && name.trim()
        ? name
        : CONVERSATION_DEFAULTS.name,
    orderFirst:
      typeof orderFirst === 'boolean'
        ? orderFirst
        : CONVERSATION_DEFAULTS.orderFirst,
  };
}

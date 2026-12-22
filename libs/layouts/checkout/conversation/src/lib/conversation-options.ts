import { Options } from '@marketplace/core/configuration/util';

export interface ConversationOptions {
  /** Never a person's name when nobody is there. */
  readonly name: string;
  readonly tilted: boolean;
}

export const DEFAULTS: ConversationOptions = {
  name: 'Checkout assistant',
  tilted: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ name, tilted }: Options): ConversationOptions {
  return {
    name: typeof name === 'string' && name.trim() ? name : DEFAULTS.name,
    tilted: typeof tilted === 'boolean' ? tilted : DEFAULTS.tilted,
  };
}

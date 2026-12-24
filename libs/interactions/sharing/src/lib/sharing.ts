import { defineInteraction } from '@marketplace/core/interactions/util';

export const sharing = defineInteraction({
  name: 'sharing',
  choices: ['system-menu', 'own-menu', 'copy-link'],
  standard: 'system-menu',
});

export type SharingChoice = (typeof sharing.choices)[number];

export interface Shared {
  readonly title: string;
  /** A sentence that goes with the link where there is room for one. */
  readonly text?: string;
  /** The full address, with `https://`. */
  readonly url: string;
}

export interface ShareTarget {
  readonly name: 'email' | 'sms' | 'whatsapp' | 'telegram' | 'facebook' | 'x';
  readonly url: string;
}

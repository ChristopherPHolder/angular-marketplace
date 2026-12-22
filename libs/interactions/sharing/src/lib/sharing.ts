import { defineInteraction } from '@marketplace/core/interactions/util';
import { buildQuery } from '@marketplace/toolkit/urls';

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
  readonly name: 'email' | 'sms' | 'whatsapp' | 'telegram' | 'facebook';
  readonly url: string;
}

/**
 * Plain links for a menu of our own. Nothing is loaded from these companies, so
 * they learn about somebody only when that person picks them.
 */
export function shareTargets({ title, text, url }: Shared): ShareTarget[] {
  const message = `${text ?? title} ${url}`;
  // Mail and text messages take %20 for a space, not the + of web addresses.
  const spaces = (query: string) => query.replace(/\+/g, '%20');
  return [
    {
      name: 'email',
      url: `mailto:?${spaces(buildQuery({ subject: title, body: message }))}`,
    },
    { name: 'sms', url: `sms:?&${spaces(buildQuery({ body: message }))}` },
    {
      name: 'whatsapp',
      url: `https://wa.me/?${buildQuery({ text: message })}`,
    },
    {
      name: 'telegram',
      url: `https://t.me/share/url?${buildQuery({ url, text: text ?? title })}`,
    },
    {
      name: 'facebook',
      url: `https://www.facebook.com/sharer/sharer.php?${buildQuery({ u: url })}`,
    },
  ];
}

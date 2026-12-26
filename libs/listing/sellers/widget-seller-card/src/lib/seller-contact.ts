import { DOCUMENT, computed, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { buildQuery } from '@marketplace/toolkit/urls';
import { checkPhone } from '@marketplace/toolkit/validation';
import { SellerCardOptions } from './seller-card-options';

/** What there is to know about reaching a seller. */
export interface SellerContact {
  readonly phone: string;
  /** Whether the seller answers chats on that number. */
  readonly takesChats: boolean;
  readonly options: SellerCardOptions;
  /** What it is about. Nothing on a page about the seller. */
  readonly title?: string;
}

/** The number to dial, and the address of a WhatsApp message that is already begun. */
export function injectContact(contact: () => SellerContact) {
  const texts = inject(Texts);
  const page = inject(DOCUMENT).location;

  /** With the country, or `undefined` when nobody knows which one it is. */
  const international = computed(() => {
    const { phone, options } = contact();
    const hasCountry = /^\s*(\+|00)/.test(phone);
    if (!hasCountry && !options.callingCode) return undefined;
    const checked = checkPhone(phone, options.callingCode);
    return checked.valid ? checked.value : undefined;
  });
  const dialled = computed(
    () => international() ?? contact().phone.replace(/[^\d+]/g, ''),
  );
  const whatsApp = computed(() => {
    const { options, takesChats, title } = contact();
    const number = international();
    const isOffered = takesChats && options.contact === 'phone-and-whatsapp';
    if (!isOffered || !number) return '';
    const text = [texts.text(options.greeting), title, page.href]
      .filter(Boolean)
      .join(' ');
    return `https://wa.me/${number.slice(1)}?${buildQuery({ text })}`;
  });
  return { dialled, whatsApp };
}

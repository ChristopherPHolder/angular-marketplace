import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Store, StoreDraft } from '@marketplace/entities/store/model';

/** What a form about store starts with. */
export function storeAnswers(shop: Store): FormValues {
  return {
    name: shop.name,
    street: shop.street,
    postalCode: shop.postalCode,
    city: shop.city,
    country: shop.country,
    phone: shop.phone,
    timeZone: shop.timeZone,
    services: shop.services.join(', '),
    area: shop.area,
    note: shop.note,
    openedAt: shop.openedAt?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function storeChangesFrom(values: FormValues): Partial<StoreDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    street: answers.text('street'),
    postalCode: answers.text('postalCode'),
    city: answers.text('city'),
    country: answers.text('country'),
    phone: answers.text('phone'),
    timeZone: answers.text('timeZone'),
    services: answers.list('services'),
    area: answers.number('area'),
    note: answers.has('note') ? answers.text('note') : undefined,
    openedAt: answers.has('openedAt') ? answers.text('openedAt') : undefined,
  };
}

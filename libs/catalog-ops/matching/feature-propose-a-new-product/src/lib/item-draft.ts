import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ItemDraft } from '@marketplace/entities/item/model';

/** What the page knows without asking. */
export interface ItemStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function itemDraftFrom(values: FormValues, from: ItemStart): ItemDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    number: answers.text('number'),
    barcode: answers.has('barcode') ? answers.text('barcode') : undefined,
    kind: answers.choice('kind', 'single'),
    brand: answers.has('brand') ? answers.text('brand') : undefined,
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    price: answers.money('price', from.currency),
    weight: answers.has('weight') ? answers.number('weight') : undefined,
    categoryId: '',
    pictures: [],
  };
}

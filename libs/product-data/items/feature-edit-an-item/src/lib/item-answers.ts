import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Item, ItemDraft } from '@marketplace/entities/item/model';

/** What a form about item starts with. */
export function itemAnswers(item: Item): FormValues {
  return {
    name: item.name,
    number: item.number,
    barcode: item.barcode,
    kind: item.kind,
    brand: item.brand,
    description: item.description,
    price: item.price.amount,
    weight: item.weight,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function itemChangesFrom(
  values: FormValues,
  currency: string,
): Partial<ItemDraft> {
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
    price: answers.money('price', currency),
    weight: answers.has('weight') ? answers.number('weight') : undefined,
  };
}

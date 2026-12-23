import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';

/** What a form about lot starts with. */
export function lotAnswers(lot: Lot): FormValues {
  return {
    number: lot.number,
    title: lot.title,
    description: lot.description,
    estimate: lot.estimate.amount,
    startingPrice: lot.startingPrice.amount,
    reserve: lot.reserve?.amount,
    closesAt: lot.closesAt.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function lotChangesFrom(
  values: FormValues,
  currency: string,
): Partial<LotDraft> {
  const answers = new Answers(values);
  return {
    number: answers.number('number'),
    title: answers.text('title'),
    description: answers.text('description'),
    estimate: answers.money('estimate', currency),
    startingPrice: answers.money('startingPrice', currency),
    reserve: answers.has('reserve')
      ? answers.money('reserve', currency)
      : undefined,
    closesAt: answers.day('closesAt'),
  };
}

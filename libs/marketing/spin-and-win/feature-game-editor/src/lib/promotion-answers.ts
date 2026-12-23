import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';

/** What a form about promotion starts with. */
export function promotionAnswers(promotion: Promotion): FormValues {
  return {
    name: promotion.name,
    code: promotion.code,
    kind: promotion.kind,
    percentage: promotion.percentage,
    amount: promotion.amount?.amount,
    minimum: promotion.minimum?.amount,
    terms: promotion.terms,
    limit: promotion.limit,
    startsAt: promotion.startsAt.slice(0, 10),
    endsAt: promotion.endsAt.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function promotionChangesFrom(
  values: FormValues,
  currency: string,
): Partial<PromotionDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    code: answers.has('code') ? answers.text('code') : undefined,
    kind: answers.choice('kind', 'percentage'),
    percentage: answers.has('percentage')
      ? answers.number('percentage')
      : undefined,
    amount: answers.has('amount')
      ? answers.money('amount', currency)
      : undefined,
    minimum: answers.has('minimum')
      ? answers.money('minimum', currency)
      : undefined,
    terms: answers.has('terms') ? answers.text('terms') : undefined,
    limit: answers.has('limit') ? answers.number('limit') : undefined,
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
  };
}

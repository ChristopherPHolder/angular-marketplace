import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Contract, ContractDraft } from '@marketplace/entities/contract/model';

/** What a form about contract starts with. */
export function contractAnswers(contract: Contract): FormValues {
  return {
    title: contract.title,
    kind: contract.kind,
    value: contract.value.amount,
    startsAt: contract.startsAt.slice(0, 10),
    endsAt: contract.endsAt.slice(0, 10),
    noticeDays: contract.noticeDays,
    renews: contract.renews,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function contractChangesFrom(
  values: FormValues,
  currency: string,
): Partial<ContractDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    kind: answers.choice('kind', 'supply'),
    value: answers.money('value', currency),
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    noticeDays: answers.number('noticeDays'),
    renews: answers.isYes('renews'),
  };
}

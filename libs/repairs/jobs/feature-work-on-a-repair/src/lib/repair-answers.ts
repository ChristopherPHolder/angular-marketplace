import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';

/** What a form about repair starts with. */
export function repairAnswers(repair: Repair): FormValues {
  return {
    fault: repair.fault,
    diagnosis: repair.diagnosis,
    estimate: repair.estimate?.amount,
    cost: repair.cost?.amount,
    warranty: repair.warranty,
    promisedAt: repair.promisedAt.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function repairChangesFrom(
  values: FormValues,
  currency: string,
): Partial<RepairDraft> {
  const answers = new Answers(values);
  return {
    fault: answers.text('fault'),
    diagnosis: answers.has('diagnosis') ? answers.text('diagnosis') : undefined,
    estimate: answers.has('estimate')
      ? answers.money('estimate', currency)
      : undefined,
    cost: answers.has('cost') ? answers.money('cost', currency) : undefined,
    warranty: answers.isYes('warranty'),
    promisedAt: answers.day('promisedAt'),
  };
}

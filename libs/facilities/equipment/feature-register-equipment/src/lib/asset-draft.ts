import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AssetDraft } from '@marketplace/entities/asset/model';

/** What the page knows without asking. */
export interface AssetStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function assetDraftFrom(
  values: FormValues,
  from: AssetStart,
): AssetDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    tag: answers.text('tag'),
    kind: answers.choice('kind', 'tool'),
    dayRate: answers.money('dayRate', from.currency),
    deposit: answers.money('deposit', from.currency),
    condition: answers.choice('condition', 'new'),
    serviceDueAt: answers.has('serviceDueAt')
      ? answers.text('serviceDueAt')
      : undefined,
  };
}

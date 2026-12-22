import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { FormAnswerSource } from '@marketplace/entities/form-answer/contract';
import {
  FormAnswer,
  FormAnswerDraft,
  canFormAnswerBecome,
  formAnswerTitle,
  selectFormAnswers,
} from '@marketplace/entities/form-answer/model';

import { FormAnswerRecord, makeFormAnswers } from './make-form-answers';

/** Answers that live in memory. What people change stays until the server stops. */
export function createDemoFormAnswerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): FormAnswerSource {
  const demo = connection.market(market);

  const settle = (item: FormAnswerRecord): FormAnswer => ({
    ...item,
    formName: demo.nameOf('form', item.formId),
    personName: item.personId ? demo.nameOf('user', item.personId) : undefined,
  });
  const table = demo.table<FormAnswer>(
    'form-answer',
    formAnswerTitle,
    (start, chance) => makeFormAnswers(start, chance).map(settle),
  );

  return demoSource<FormAnswer, FormAnswerDraft, FormAnswerRecord>({
    label: 'answer',
    table,
    select: selectFormAnswers,
    begin: (draft, id) => ({ status: 'new', sentAt: demo.at(0), ...draft, id }),
    settle,

    canBecome: canFormAnswerBecome,
  });
}

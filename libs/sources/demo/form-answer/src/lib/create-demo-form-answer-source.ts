import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  FORM_ANSWER_KIND,
  FormAnswer,
  FormAnswerDraft,
} from '@marketplace/entities/form-answer/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { FormAnswerRecord, makeFormAnswers } from './make-form-answers';

/** Answers that live in memory. What people change stays until the server stops. */
export function createDemoFormAnswerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<FormAnswer, FormAnswerDraft> {
  const demo = connection.market(market);

  const settle = (item: FormAnswerRecord): FormAnswer => ({
    ...item,
    formName: demo.nameOf('form', item.formId),
    personName: item.personId ? demo.nameOf('user', item.personId) : undefined,
  });
  const table = demo.tableOf(FORM_ANSWER_KIND, makeFormAnswers, settle);

  return demoSource<FormAnswer, FormAnswerDraft, FormAnswerRecord>({
    kind: FORM_ANSWER_KIND,
    table,
    begin: (draft, id, now) => ({ status: 'new', sentAt: now, ...draft, id }),
    settle,
  });
}

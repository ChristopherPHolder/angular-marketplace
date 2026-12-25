import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Question,
  QUESTION_KIND,
  QuestionDraft,
} from '@marketplace/entities/question/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { QuestionRecord, makeQuestions } from './make-questions';

/** Questions that live in memory. What people change stays until the server stops. */
export function createDemoQuestionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Question, QuestionDraft> {
  const demo = connection.market(market);

  const settle = (item: QuestionRecord): Question => ({
    ...item,
    askedByName: demo.nameOf('user', item.askedById),
    listingName: demo.nameOf('listing', item.listingId),
    answeredByName: item.answeredById
      ? demo.nameOf('user', item.answeredById)
      : undefined,
    answeredAt: item.answeredAt ?? (item.answer ? demo.at(0) : undefined),
  });
  const table = demo.tableOf(QUESTION_KIND, makeQuestions, settle);

  return demoSource<Question, QuestionDraft, QuestionRecord>({
    kind: QUESTION_KIND,
    table,
    begin: (draft, id) => ({
      status: 'open',
      helpful: 0,
      askedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
  });
}

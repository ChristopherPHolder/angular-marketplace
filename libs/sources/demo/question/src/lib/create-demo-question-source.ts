import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { QuestionSource } from '@marketplace/entities/question/contract';
import {
  Question,
  QuestionDraft,
  canQuestionBecome,
  questionTitle,
  selectQuestions,
} from '@marketplace/entities/question/model';

import { QuestionRecord, makeQuestions } from './make-questions';

/** Questions that live in memory. What people change stays until the server stops. */
export function createDemoQuestionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): QuestionSource {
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
  const table = demo.table<Question>(
    'question',
    questionTitle,
    (start, chance) => makeQuestions(start, chance).map(settle),
  );

  return demoSource<Question, QuestionDraft, QuestionRecord>({
    label: 'question',
    table,
    select: selectQuestions,
    begin: (draft, id) => ({
      status: 'open',
      helpful: 0,
      askedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canQuestionBecome,
  });
}

import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Question,
  QUESTION_KIND,
  QuestionDraft,
} from '@marketplace/entities/question/model';
import {
  ReviewProviderConnection,
  toOwnId,
} from '@marketplace/sources/review-provider/connection';
import { fromQuestion, toQuestion } from './to-question';

/** Questions from the review provider. */
export function createReviewProviderQuestionSource(
  market: MarketConfiguration,
  connection: ReviewProviderConnection,
): DataSource<Question, QuestionDraft> {
  return providerSource({
    kind: QUESTION_KIND,
    account: connection.account(market),
    resource: 'questions',
    toOwnId,
    toOurs: toQuestion,
    toTheirs: fromQuestion,
  });
}

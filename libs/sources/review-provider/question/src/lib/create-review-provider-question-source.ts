import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { QuestionSource } from '@marketplace/entities/question/contract';
import {
  canQuestionBecome,
  selectQuestions,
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
): QuestionSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectQuestions(
        (await account.all('questions')).map(toQuestion),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('questions', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toQuestion);
    },
    create: async (draft) =>
      toQuestion(await account.create('questions', fromQuestion(draft))),
    async change(id, changes) {
      const theirs = await account.one('questions', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no question ${id}`);
      const before = toQuestion(theirs);
      if (changes.status && !canQuestionBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This question is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toQuestion(
        await account.change(
          'questions',
          theirs.id,
          fromQuestion({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('questions', toOwnId(id)),
  };
}

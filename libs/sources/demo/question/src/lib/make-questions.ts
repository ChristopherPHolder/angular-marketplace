import type { DemoStart } from '@marketplace/sources/demo/connection';
import type { Question } from '@marketplace/entities/question/model';

/** Without what is worked out each time: names that follow from the rest. */
export type QuestionRecord = Omit<
  Question,
  'askedByName' | 'listingName' | 'answeredByName'
>;

/** Questions on the first day, the same ones every time the server starts. */
export const makeQuestions = ({
  world,
}: DemoStart): readonly QuestionRecord[] =>
  world.questions.map(({ listing, ...question }) => ({
    ...question,
    listingId: listing.id,
  }));

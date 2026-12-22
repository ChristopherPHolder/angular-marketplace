import type { Question } from './question';
import { QUESTION_STATUSES } from './question-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Question>(
  {
    id: text,
    status: oneOf(QUESTION_STATUSES),
    text: text,
    askedById: text,
    askedByName: text,
    listingId: text,
    listingName: text,
    helpful: number,
    askedAt: moment,
  },
  {
    answer: text,
    answeredById: text,
    answeredByName: text,
    answeredAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readQuestion(value: unknown): Question | undefined {
  return read(value);
}

import type { Case } from './case';
import {
  CASE_PRIORITY_OPTIONS,
  CASE_STATUSES,
  CASE_TOPIC_OPTIONS,
} from './case-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Case>(
  {
    id: text,
    status: oneOf(CASE_STATUSES),
    number: text,
    subject: text,
    text: text,
    topic: oneOf(CASE_TOPIC_OPTIONS),
    priority: oneOf(CASE_PRIORITY_OPTIONS),
    openedById: text,
    openedByName: text,
    openedAt: moment,
    updatedAt: moment,
  },
  {
    assigneeId: text,
    assigneeName: text,
    conversationId: text,
    conversationName: text,
    satisfaction: number,
    answerBy: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCase(value: unknown): Case | undefined {
  return read(value);
}

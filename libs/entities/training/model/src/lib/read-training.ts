import type { Training } from './training';
import { TRAINING_STATUSES, TRAINING_TOPIC_OPTIONS } from './training-options';
import { flag, moment, number, object, oneOf, picture, text } from './readers';

const read = object<Training>(
  {
    id: text,
    status: oneOf(TRAINING_STATUSES),
    title: text,
    userId: text,
    userName: text,
    topic: oneOf(TRAINING_TOPIC_OPTIONS),
    hours: number,
    required: flag,
    dueAt: moment,
    validMonths: number,
  },
  {
    trainer: text,
    picture: picture,
    passedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readTraining(value: unknown): Training | undefined {
  return read(value);
}

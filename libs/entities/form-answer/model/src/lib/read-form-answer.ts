import type { FormAnswer } from './form-answer';
import {
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
} from './form-answer-options';
import { moment, number, object, oneOf, text } from './readers';
import { cleanAnswers } from '@marketplace/core/forms/util';

const read = object<FormAnswer>(
  {
    id: text,
    status: oneOf(FORM_ANSWER_STATUSES),
    formId: text,
    formName: text,
    from: text,
    values: cleanAnswers,
    place: oneOf(FORM_ANSWER_PLACE_OPTIONS),
    seconds: number,
    sentAt: moment,
  },
  {
    personId: text,
    personName: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readFormAnswer(value: unknown): FormAnswer | undefined {
  return read(value);
}

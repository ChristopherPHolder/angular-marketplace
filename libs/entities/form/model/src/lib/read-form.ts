import type { Form } from './form';
import { FORM_KIND_OPTIONS, FORM_STATUSES } from './form-options';
import { flag, moment, number, object, oneOf, text } from './readers';
import { cleanQuestions } from '@marketplace/core/forms/util';

const read = object<Form>(
  {
    id: text,
    status: oneOf(FORM_STATUSES),
    name: text,
    kind: oneOf(FORM_KIND_OPTIONS),
    questions: (value) =>
      Array.isArray(value) ? cleanQuestions(value) : undefined,
    button: text,
    thanks: text,
    language: text,
    needsAccount: flag,
    once: flag,
    answers: number,
    updatedAt: moment,
  },
  {
    intro: text,
    most: number,
    opensAt: moment,
    closesAt: moment,
    ownerId: text,
    ownerName: text,
    opened: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readForm(value: unknown): Form | undefined {
  return read(value);
}

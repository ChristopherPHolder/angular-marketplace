import type { FormAnswer } from './form-answer';
import {
  canFormAnswerBecome,
  isFormAnswerOpen,
  nextFormAnswerStatuses,
} from './form-answer-rules';

const formAnswer: FormAnswer = {
  id: 'demo:1',
  status: 'new',
  formId: 'demo:1',
  formName: 'Somebody',
  from: 'Ada Field',
  values: { how: 7, why: 'Quick and friendly' },
  place: 'page',
  seconds: 20,
  sentAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<FormAnswer> = {}): FormAnswer => ({
  ...formAnswer,
  ...changes,
});

describe('the rules of an answer', () => {
  it('goes from new only where it may', () => {
    const one = create({ status: 'new' });

    expect(nextFormAnswerStatuses(one)).toEqual(['read', 'done', 'spam']);
    expect(canFormAnswerBecome(one, 'read')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isFormAnswerOpen(create({ status: 'new' }))).toBe(true);
    expect(isFormAnswerOpen(create({ status: 'done' }))).toBe(false);
  });
});

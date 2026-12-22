import type { Form } from './form';
import {
  canFormBecome,
  formProblem,
  isFormOpen,
  isFormOpenAt,
  nextFormStatuses,
  shareWhoFinished,
} from './form-rules';

const form: Form = {
  id: 'demo:1',
  status: 'draft',
  name: 'Ask for a visit',
  kind: 'form',
  questions: [
    { name: 'how', label: 'How was it?', type: 'scale', min: 0, max: 10 },
    { name: 'why', label: 'Why?', type: 'long-text' },
  ],
  button: 'Send',
  thanks: 'Thank you! We read every answer.',
  language: 'en',
  needsAccount: false,
  once: false,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  answers: 0,
  opened: 0,
  updatedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Form> = {}): Form => ({ ...form, ...changes });

describe('the rules of a form', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextFormStatuses(one)).toEqual(['open', 'archived']);
    expect(canFormBecome(one, 'open')).toBe(true);
    expect(canFormBecome(one, 'closed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isFormOpen(create({ status: 'draft' }))).toBe(true);
    expect(isFormOpen(create({ status: 'open' }))).toBe(false);
  });

  it('takes answers between two days, and only so many', () => {
    const now = new Date('2026-03-10T12:00:00Z');
    const open = create({
      status: 'open',
      opensAt: '2026-03-01T00:00:00Z',
      closesAt: '2026-04-01T00:00:00Z',
      most: 10,
      answers: 9,
    });

    expect(isFormOpenAt(open, now)).toBe(true);
    expect(isFormOpenAt({ ...open, answers: 10 }, now)).toBe(false);
    expect(isFormOpenAt({ ...open, status: 'draft' }, now)).toBe(false);
    expect(
      isFormOpenAt({ ...open, opensAt: '2026-03-11T00:00:00Z' }, now),
    ).toBe(false);
    expect(
      isFormOpenAt({ ...open, closesAt: '2026-03-10T00:00:00Z' }, now),
    ).toBe(false);
  });

  it('knows how many got to the end', () => {
    expect(shareWhoFinished({ answers: 30, opened: 120 })).toBe(25);
    expect(shareWhoFinished({ answers: 0, opened: 0 })).toBe(0);
  });

  it('opens once every question makes sense', () => {
    const why = {
      name: 'why',
      label: 'Why?',
      type: 'text' as const,
      when: { question: 'how', is: 'answered' as const },
    };
    const how = { name: 'how', label: 'How?', type: 'text' as const };
    const openWith = (questions: Form['questions']) =>
      formProblem(create({ status: 'open', opensAt: undefined, questions }));

    expect(openWith([])).toBe('It asks nothing yet');
    expect(openWith([{ ...how, label: ' ' }])).toBe(
      'One of the questions is empty',
    );
    expect(openWith([why, how])).toBe(
      'A question depends on one that comes later',
    );
    expect(openWith([how, why])).toBeUndefined();
  });
});

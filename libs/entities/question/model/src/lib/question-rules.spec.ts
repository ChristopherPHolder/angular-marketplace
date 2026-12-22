import type { Question } from './question';
import {
  canQuestionBecome,
  isQuestionOpen,
  mostUsefulQuestions,
  nextQuestionStatuses,
} from './question-rules';

const question: Question = {
  id: 'demo:1',
  status: 'open',
  text: 'Can I pick it up on a Sunday?',
  askedById: 'demo:1',
  askedByName: 'Somebody',
  listingId: 'demo:1',
  listingName: 'Somebody',
  helpful: 0,
  askedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Question> = {}): Question => ({
  ...question,
  ...changes,
});

describe('the rules of a question', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextQuestionStatuses(one)).toEqual(['answered', 'hidden']);
    expect(canQuestionBecome(one, 'answered')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isQuestionOpen(create({ status: 'open' }))).toBe(true);
    expect(isQuestionOpen(create({ status: 'answered' }))).toBe(false);
  });

  it('puts what helps first', () => {
    const questions = [
      create({ id: 'demo:1', helpful: 9 }),
      create({ id: 'demo:2', helpful: 1, answer: 'Yes' }),
      create({ id: 'demo:3', helpful: 5, answer: 'No' }),
      create({ id: 'demo:4', helpful: 99, status: 'hidden' }),
    ];

    expect(mostUsefulQuestions(questions).map(({ id }) => id)).toEqual([
      'demo:3',
      'demo:2',
      'demo:1',
    ]);
  });
});

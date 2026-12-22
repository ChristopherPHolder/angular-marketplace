import { readQuestion } from './read-question';
import { questionWords, selectQuestions } from './select-questions';
import type { Question } from './question';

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

describe(readQuestion, () => {
  it('reads what we send, and nothing else', () => {
    expect(readQuestion({ ...question, surprise: true })).toEqual(question);
  });

  it('refuses it without text', () => {
    expect(readQuestion({ ...question, text: undefined })).toBeUndefined();
    expect(readQuestion({ ...question, status: 'made-up' })).toBeUndefined();
    expect(readQuestion('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readQuestion({ ...question, answer: Symbol() })).toEqual(question);
  });
});

describe(selectQuestions, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...question, id: `demo:${id}` }));
    const all = [question, ...others];

    expect(questionWords(question)).toContain('Can I pick it up on a Sunday?');
    expect(
      selectQuestions(all, { text: 'can', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectQuestions(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectQuestions(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});

import { questionsLike } from './questions-like';

describe(questionsLike, () => {
  const questions = [
    { text: 'Can you also send it?', answer: 'Yes, well packed.' },
    { text: 'How will it be packed?', answer: 'In a box.' },
    { text: 'Is the receipt still there?', answer: undefined },
  ];
  const like = (written: string) =>
    questionsLike(questions, written)?.map(({ text }) => text);

  it('finds the same words in questions and answers, also in another form', () => {
    expect(like('Do you still have the RECEIPTS?')).toEqual([
      'Is the receipt still there?',
    ]);
    expect(like('What packaging do you use')).toEqual([]);
    expect(like('Is it packed')).toEqual([
      'Can you also send it?',
      'How will it be packed?',
    ]);
  });

  it('puts what shares the rarer word first', () => {
    expect(like('packed with the receipt')?.[0]).toBe(
      'Is the receipt still there?',
    );
  });

  it('waits for a word that says something', () => {
    expect(like('')).toBeUndefined();
    expect(like('Can you')).toBeUndefined();
  });
});

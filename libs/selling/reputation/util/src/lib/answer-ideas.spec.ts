import { answerIdeas, firstName } from './answer-ideas';

describe(answerIdeas, () => {
  it('says sorry to nobody who is happy', () => {
    expect(answerIdeas({ rating: 5 })[0]).toContain('Enjoy it');
    expect(answerIdeas({ rating: 3 })[0]).toContain('made it perfect');
    expect(answerIdeas({ rating: 1 })[0]).toContain('sorry');
  });
});

describe(firstName, () => {
  it('leaves out the rest', () => {
    expect(firstName(' Ada  Field ')).toBe('Ada');
  });
});

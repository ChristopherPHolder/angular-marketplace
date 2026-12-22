import {
  FormQuestion,
  askedQuestions,
  cleanAnswers,
  cleanQuestions,
  givenAnswers,
  isConditionMet,
  pagesOf,
} from './form-question';

const QUESTIONS: readonly FormQuestion[] = [
  {
    name: 'came',
    label: 'Did it arrive?',
    type: 'choice',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
  {
    name: 'score',
    label: 'How was it?',
    type: 'scale',
    min: 0,
    max: 10,
    ends: ['Bad', 'Great'],
    when: { question: 'came', is: 'is', value: 'yes' },
    page: 'About the parcel',
  },
  {
    name: 'why',
    label: 'What went wrong?',
    type: 'long-text',
    when: { question: 'score', is: 'less-than', value: '6' },
  },
];

describe(askedQuestions, () => {
  it('asks further only where it makes sense', () => {
    const names = (answers: Record<string, unknown>) =>
      askedQuestions(QUESTIONS, answers).map(({ name }) => name);

    expect(names({})).toEqual(['came']);
    expect(names({ came: 'yes' })).toEqual(['came', 'score']);
    expect(names({ came: 'yes', score: 2 })).toEqual(['came', 'score', 'why']);
    // Somebody changed their mind: the score is still there, but nobody asked.
    expect(names({ came: 'no', score: 2 })).toEqual(['came']);
  });

  it('forgets answers to questions that disappeared', () => {
    const answers = { came: 'no', score: 2, why: 'Broken' };

    expect(givenAnswers(QUESTIONS, answers)).toEqual({ came: 'no' });
  });
});

describe(isConditionMet, () => {
  it.each([
    ['answered', undefined, 0, true],
    ['answered', undefined, '', false],
    ['is', 'red', ['blue', 'red'], true],
    ['is-not', 'red', 'blue', true],
    ['is', 'yes', true, true],
    ['more-than', '5', 6, true],
    ['less-than', '5', null, false],
  ] as const)('%s %s for %s: %s', (is, value, answer, expected) => {
    expect(isConditionMet({ question: 'q', is, value }, { q: answer })).toBe(
      expected,
    );
  });
});

describe(pagesOf, () => {
  it('starts a page where a question names one', () => {
    expect(
      pagesOf(QUESTIONS).map(({ name, questions }) => [name, questions.length]),
    ).toEqual([
      ['', 1],
      ['About the parcel', 2],
    ]);
  });
});

describe(cleanQuestions, () => {
  it('leaves good questions as they are', () => {
    expect(cleanQuestions(JSON.parse(JSON.stringify(QUESTIONS)))).toEqual(
      QUESTIONS,
    );
  });

  it('drops what cannot be asked, and conditions on what comes later', () => {
    const [first, ...others] = cleanQuestions([
      { ...QUESTIONS[2], when: { question: 'came', is: 'answered' } },
      { ...QUESTIONS[2] },
      { name: 'pay', label: 'Card number', type: 'password' },
      { name: '"><b>', label: 'Name', type: 'text' },
    ]);

    expect(first).not.toHaveProperty('when');
    expect(others).toEqual([]);
  });
});

describe(cleanAnswers, () => {
  it('keeps what somebody can have answered', () => {
    const given = { how: 4, name: 'Ada', call: false, likes: ['a', 'b'] };

    expect(cleanAnswers({ ...given, odd: { a: 1 }, lost: null })).toEqual(
      given,
    );
    expect(cleanAnswers('nothing')).toEqual({});
  });
});

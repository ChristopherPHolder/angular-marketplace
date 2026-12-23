import { Question, answersTo, questions, readAnswers } from './questions';

const [WAY]: readonly Question[] = questions().read([
  { name: 'way', label: 'Kilometers a year', standard: 12_000, max: 40_000 },
]);

describe(answersTo, () => {
  it.each([
    ['what somebody said', { way: 8000 }, 20_000, 8000],
    ['or what the listing knows', {}, 20_000, 20_000],
    ['or what is usual', {}, undefined, 12_000],
    ['but never more than there is to set', { way: 90_000 }, 1, 40_000],
  ])('takes %s', (_, said, known, answer) => {
    expect(answersTo([{ ...WAY, field: 'way' }], said, () => known)).toEqual({
      way: answer,
    });
  });

  it('asks no listing where the market named no field', () => {
    expect(answersTo([WAY], {}, () => 5)).toEqual({ way: 12_000 });
  });
});

describe(readAnswers, () => {
  it('keeps numbers only', () => {
    expect(readAnswers({ way: 8000, days: 'many' })).toEqual({ way: 8000 });
    expect(readAnswers(null)).toEqual({});
  });
});

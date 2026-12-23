import {
  PromotionAnswers,
  answersAgain,
  answersFrom,
  newPromotionAnswers,
  problemsWith,
  suggestCode,
  toPromotionDraft,
} from './promotion-answers';

const TODAY = '2026-03-09';
const answers = (changes: Partial<PromotionAnswers> = {}) => ({
  ...newPromotionAnswers(TODAY),
  name: 'Spring clearance',
  ...changes,
});

describe('the answers about a promotion', () => {
  it('starts today and lasts two weeks', () => {
    expect(newPromotionAnswers(TODAY).days).toEqual({
      from: '2026-03-09',
      to: '2026-03-22',
    });
  });

  it('says what is missing, and only for what it is about', () => {
    expect(problemsWith(answers(), TODAY)).toEqual({});
    expect(
      problemsWith(
        answers({
          name: ' ',
          percentage: 0,
          needsCode: true,
          code: 'a b',
          days: null,
        }),
        TODAY,
      ),
    ).toEqual({
      name: 'Give it a name',
      percentage: 'From 1 to 100 percent',
      code: '3 to 20 letters and numbers, without spaces',
      days: 'Say from when to when',
    });
    expect(
      problemsWith(answers({ kind: 'free-delivery', percentage: 0 }), TODAY),
    ).toEqual({});
  });

  it('doesn’t start in the past only to be over', () => {
    const days = { from: '2026-03-01', to: '2026-03-08' };

    expect(problemsWith(answers({ days }), TODAY)).toEqual({
      days: 'That is over already',
    });
  });

  it('sends only what belongs to its kind', () => {
    const draft = toPromotionDraft(
      answers({
        kind: 'amount',
        amount: 5,
        minimum: 40,
        code: 'LEFTOVER',
      }),
      'EUR',
    );

    expect(draft).toMatchObject({
      name: 'Spring clearance',
      kind: 'amount',
      percentage: undefined,
      amount: { amount: 5, currency: 'EUR' },
      minimum: { amount: 40, currency: 'EUR' },
      code: undefined,
      startsAt: '2026-03-09T00:00:00.000Z',
      endsAt: '2026-03-22T23:59:59.000Z',
    });
  });

  it('comes back as it was, or again from today', () => {
    const before = answers({ needsCode: true, code: 'SPRING10', limit: 50 });
    const promotion = {
      ...toPromotionDraft(before, 'EUR'),
      id: 'demo:1',
      status: 'ended' as const,
      used: 50,
    };

    expect(answersFrom(promotion)).toEqual(before);
    expect(answersAgain(promotion, '2026-05-01')).toEqual({
      ...before,
      days: { from: '2026-05-01', to: '2026-05-14' },
    });
  });

  it('suggests a code people can remember', () => {
    expect(suggestCode(answers({ percentage: 20 }))).toBe('SPRING20');
    expect(suggestCode(answers({ name: 'Für Späte', kind: 'amount' }))).toBe(
      'FUR',
    );
    expect(suggestCode(answers({ name: '', percentage: null }))).toBe('THANKS');
  });
});

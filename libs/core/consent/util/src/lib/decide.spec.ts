import { ConsentFacts, isPurposeAllowed } from './decide';

const ASKED: ConsentFacts = {
  purposes: ['measuring', 'suggestions'],
  before: 'nothing',
  browserRefuses: false,
};

describe(isPurposeAllowed, () => {
  it('waits for an answer', () => {
    const answer = { allowed: ['measuring'], at: '', version: 1 } as const;

    expect(isPurposeAllowed('measuring', ASKED)).toBe(false);
    expect(isPurposeAllowed('measuring', { ...ASKED, answer })).toBe(true);
    expect(isPurposeAllowed('suggestions', { ...ASKED, answer })).toBe(false);
  });

  it('goes ahead where a market may, until the browser says no', () => {
    const relaxed: ConsentFacts = { ...ASKED, before: 'everything' };

    expect(isPurposeAllowed('measuring', relaxed)).toBe(true);
    expect(
      isPurposeAllowed('measuring', { ...relaxed, browserRefuses: true }),
    ).toBe(false);
  });

  it('never allows what a market doesn’t ask for', () => {
    expect(
      isPurposeAllowed('marketing', { ...ASKED, before: 'everything' }),
    ).toBe(false);
  });
});

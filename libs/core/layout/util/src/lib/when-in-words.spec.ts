import { Condition } from '@marketplace/core/configuration/util';
import { whenInWords, whyNobody } from './when-in-words';

describe(whenInWords, () => {
  it.each<[Condition | undefined, readonly string[]]>([
    [undefined, []],
    [{ signedIn: false }, ['Visitors only']],
    [{ signedIn: true }, ['Signed-in people only']],
    [{ signedIn: true, company: true }, ['Companies only']],
    [{ signedIn: true, company: false }, ['Not for companies']],
    [
      { audiences: ['regulars'], until: '2026-12-24T18:00:00Z' },
      ['Some groups of people', 'For a while'],
    ],
    [{ audiences: [], listingTypes: [] }, []],
  ])('says %j in words', (when, words) => {
    expect(whenInWords(when)).toEqual(words);
  });
});

describe(whyNobody, () => {
  const NOW = Date.parse('2026-06-01T12:00:00Z');

  it.each<[Condition | undefined, RegExp | undefined]>([
    [undefined, undefined],
    [{ signedIn: false }, undefined],
    [{ signedIn: false, company: true }, /visitor/],
    [{ signedIn: false, audiences: ['regulars'] }, /visitor/],
    [
      { from: '2026-07-02T00:00:00Z', until: '2026-07-01T00:00:00Z' },
      /ends before/,
    ],
    [{ until: '2026-05-31T00:00:00Z' }, /over/],
    [{ from: '2026-07-01T00:00:00Z' }, undefined],
  ])('finds what is wrong with %j', (when, reason) => {
    const found = whyNobody(when, NOW);

    expect(found ? reason?.test(found) : reason).toBe(
      reason ? true : undefined,
    );
  });
});

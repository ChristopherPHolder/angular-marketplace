import { listingMother } from '@marketplace/entities/listing/testing';
import { HOUSE_RULES_DEFAULTS } from '@marketplace/operations/moderation/util';
import { compareRules } from './compare-rules';

describe(compareRules, () => {
  const description = 'Worn twice, still in its box, with both pairs of laces.';
  const ivory = listingMother.build({ title: 'Ivory comb', description });
  const comb = listingMother.build({ title: 'Wooden comb', description });
  const withIvory = {
    ...HOUSE_RULES_DEFAULTS,
    words: [{ word: 'ivory', isForbidden: true }],
  };

  it('names what new rules would find', () => {
    const effect = compareRules([ivory, comb], HOUSE_RULES_DEFAULTS, withIvory);

    expect(effect.serious).toBe(1);
    expect(effect.newlyFound.map(({ listing }) => listing.title)).toEqual([
      'Ivory comb',
    ]);
    expect(effect.noLongerFound).toEqual([]);
  });

  it('names what they would miss', () => {
    const effect = compareRules([ivory, comb], withIvory, HOUSE_RULES_DEFAULTS);

    expect(effect.noLongerFound.map(({ listing }) => listing.title)).toEqual([
      'Ivory comb',
    ]);
  });

  it('counts a word as new when it is forbidden from now on', () => {
    const onlyLook = {
      ...HOUSE_RULES_DEFAULTS,
      words: [{ word: 'ivory', isForbidden: false }],
    };

    expect(compareRules([ivory], onlyLook, withIvory).newlyFound).toHaveLength(
      1,
    );
  });

  it('finds no difference when only the wording of a reason changes', () => {
    const withNote = {
      ...HOUSE_RULES_DEFAULTS,
      words: [{ word: 'ivory', isForbidden: true, note: 'Protected animals' }],
    };

    expect(compareRules([ivory], withIvory, withNote)).toMatchObject({
      newlyFound: [],
      noLongerFound: [],
    });
  });
});

import { listingMother } from '@marketplace/entities/listing/testing';
import { Hinted, hintsFor } from './hints';
import { HOUSE_RULES_DEFAULTS, HouseRules } from './house-rules';
import { markText } from './marked-text';

const FINE: Hinted = listingMother.build({
  title: 'Comet 3',
  description:
    'Worn twice, in very good condition, with the box. It is a size 42.',
  price: euros(90),
  per: 'once',
});

describe(hintsFor, () => {
  it('has nothing to say about most listings', () => {
    expect(hintsFor(FINE, HOUSE_RULES_DEFAULTS)).toEqual([]);
  });

  it.each(['replica', 'REPLICAS', 'r3plica', 'R e p l i c a', 'rep-lica'])(
    'finds a word however it is written: %s',
    (written) => {
      const hints = hintsFor(
        { ...FINE, title: `Comet 3 ${written}, new` },
        HOUSE_RULES_DEFAULTS,
      );

      expect(hints).toMatchObject([
        { field: 'title', isSerious: true, values: { word: written } },
      ]);
    },
  );

  it('leaves words alone that only contain another', () => {
    const rules = withWords({ word: 'gun', isForbidden: true });

    const texts = ['We have begun', 'A gunmetal frame', 'He gun-ned it'];

    expect(texts.map((title) => hintsFor({ ...FINE, title }, rules))).toEqual([
      [],
      [],
      [expect.objectContaining({ values: { word: 'gun', note: '' } })],
    ]);
  });

  it.each([
    'Call me on +49 170 0000000',
    'Tel. 0170/000 00 00',
    'mail to ada (at) example.org',
    'More on www.example.org/comet',
    'Look at my-shop.example.com',
  ])('finds a way around us: %s', (sentence) => {
    const hints = hintsFor(
      { ...FINE, description: `${FINE.description} ${sentence}` },
      HOUSE_RULES_DEFAULTS,
    );

    expect(hints).toMatchObject([{ reason: 'contact', isSerious: true }]);
  });

  it.each([
    '1920 x 1080 pixels',
    '0.5 to 1200 300',
    'Built 2019-2024',
    '€1,250',
  ])('knows a size from a phone number: %s', (sentence) => {
    expect(
      hintsFor(
        { ...FINE, description: `${FINE.description} ${sentence}` },
        HOUSE_RULES_DEFAULTS,
      ),
    ).toEqual([]);
  });

  it('compares the price with the one in the middle', () => {
    const others = [80, 90, 100, 120, 9000].map((amount) => ({
      price: euros(amount),
      per: 'once' as const,
    }));
    const priced = (amount: number, some = others) =>
      hintsFor({ ...FINE, price: euros(amount) }, HOUSE_RULES_DEFAULTS, some);

    expect(priced(20)).toMatchObject([
      { field: 'price', isSerious: false, values: { times: 5 } },
    ]);
    expect(priced(60)).toEqual([]);
    expect(priced(20, others.slice(0, 3))).toEqual([]);
  });

  it('says what is missing, and puts what is serious first', () => {
    const hints = hintsFor(
      { ...FINE, description: 'NEARLY NEW, BUY NOW', pictures: [] },
      HOUSE_RULES_DEFAULTS,
    );

    expect(hints.map(({ label }) => label)).toEqual([
      'Only {count} of {fewest} pictures',
      'Mostly in capitals',
      'A very short description',
    ]);
  });
});

describe(markText, () => {
  it('cuts out what was found, and loses nothing', () => {
    const text = 'A replica. Write to ada@example.org please';
    const hints = hintsFor({ ...FINE, title: text }, HOUSE_RULES_DEFAULTS);

    const parts = markText(text, hints);

    expect(parts.map((part) => part.text).join('')).toBe(text);
    expect(parts.filter(({ hint }) => hint).map((part) => part.text)).toEqual([
      'replica',
      'ada@example.org',
    ]);
  });
});

function withWords(...words: HouseRules['words']): HouseRules {
  return { ...HOUSE_RULES_DEFAULTS, words };
}

function euros(amount: number) {
  return { amount, currency: 'EUR' };
}

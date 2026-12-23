import { avoidedIn, piecesOf } from './what-is-in-it';

const AVOIDED = [
  { name: 'Milk', words: ['butter', 'whey'] },
  { name: 'Peanuts', words: ['peanut', 'peanut butter'] },
  { name: 'Nuts', words: ['nut', 'almond'] },
];

describe(piecesOf, () => {
  it('cuts out what people avoid, with the name they know it by', () => {
    expect(piecesOf('Oats, Butter, salt', AVOIDED)).toEqual([
      { text: 'Oats, ' },
      { text: 'Butter', avoided: 'Milk' },
      { text: ', salt' },
    ]);
  });

  it('marks the whole word when there are several of them', () => {
    expect(piecesOf('almonds, oats', AVOIDED)).toEqual([
      { text: 'almonds', avoided: 'Nuts' },
      { text: ', oats' },
    ]);
  });

  it.each([
    ['coconut and nutmeg', []],
    ['almonds', ['Nuts']],
    ['peanut butter', ['Peanuts']],
    ['whey (milk), almond, butter', ['Milk', 'Nuts']],
    ['buttermilk', []],
  ])('finds in “%s”: %j', (text, avoided) => {
    expect(avoidedIn(piecesOf(text, AVOIDED))).toEqual(avoided);
  });

  it('leaves a text alone when nobody avoids anything', () => {
    expect(piecesOf('Oats (whole)', [])).toEqual([{ text: 'Oats (whole)' }]);
  });
});

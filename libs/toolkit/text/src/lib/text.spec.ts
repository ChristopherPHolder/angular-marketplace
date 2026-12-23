import {
  initialsOf,
  joinWords,
  maskAllButLast,
  shorten,
  slugify,
  freeSlug,
} from './text';

describe(shorten, () => {
  it('cuts between words', () => {
    expect(shorten('Oak table, seats six people', 14)).toBe('Oak table…');
    expect(shorten('Oak table', 9)).toBe('Oak table');
  });

  it('cuts a word that is too long on its own', () => {
    expect(shorten('Donaudampfschifffahrt', 8)).toBe('Donauda…');
  });

  it('never cuts an emoji in half', () => {
    expect(shorten('👩‍🍳👩‍🍳👩‍🍳', 2)).toBe('👩‍🍳…');
  });
});

describe(slugify, () => {
  it('writes accents and signs in a way every address allows', () => {
    expect(slugify('  Café & Crème: 50% off! ')).toBe('cafe-creme-50-off');
    expect(slugify('Schöne Straße', 'de')).toBe('schoene-strasse');
  });

  it('keeps alphabets it can not translate', () => {
    expect(slugify('Стол 2')).toBe('стол-2');
  });
});

describe(initialsOf, () => {
  it('takes the first and the last name', () => {
    expect(initialsOf('ana de la cruz')).toBe('AC');
    expect(initialsOf('Vintage')).toBe('V');
    expect(initialsOf('  ')).toBe('');
  });
});

describe(maskAllButLast, () => {
  it('shows nothing of a text that is too short to hide', () => {
    expect(maskAllButLast('4000 0000 0000 4242')).toBe('•••• 4242');
    expect(maskAllButLast('123')).toBe('•••');
  });
});

describe(joinWords, () => {
  it('follows the language', () => {
    expect(joinWords(['red', 'blue', 'green'])).toBe('red, blue, and green');
    expect(joinWords(['rot', 'blau'], 'de', 'disjunction')).toBe(
      'rot oder blau',
    );
  });
});

describe(freeSlug, () => {
  it('counts on when somebody had the same idea', () => {
    expect(freeSlug('Shoe size', ['weight'])).toBe('shoe-size');
    expect(freeSlug('Shoe size', ['shoe-size', 'shoe-size-2'])).toBe(
      'shoe-size-3',
    );
  });

  it('finds one for words an address can’t have', () => {
    expect(freeSlug('???', [])).toBe('other');
  });
});

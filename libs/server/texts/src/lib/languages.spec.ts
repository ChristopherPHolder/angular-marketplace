// @vitest-environment node
import { de } from './de';
import { es } from './es';
import { allWords } from './words';

const languages = [
  { language: 'German', areas: de, texts: allWords(de) },
  { language: 'Spanish', areas: es, texts: allWords(es) },
];

describe.each(languages)('our words in $language', ({ areas, texts }) => {
  it('are there for the same texts as in the other languages', () => {
    expect(Object.keys(texts).sort()).toEqual(
      Object.keys(languages[0].texts).sort(),
    );
  });

  it('are the same in every area that says them', () => {
    // Only one of them would be used. What several areas say is in `shared`.
    const different = Object.values(areas).flatMap((words) =>
      Object.entries(words).filter(
        ([english, translated]) => texts[english] !== translated,
      ),
    );

    expect(different).toEqual([]);
  });

  it('keep the places where values go', () => {
    const placesIn = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

    const broken = Object.entries(texts).filter(
      ([english, text]) => String(placesIn(english)) !== String(placesIn(text)),
    );

    expect(broken).toEqual([]);
  });
});

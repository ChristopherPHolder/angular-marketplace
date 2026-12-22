// @vitest-environment node
import { de } from './de';
import { es } from './es';

const languages = [
  { language: 'German', texts: de },
  { language: 'Spanish', texts: es },
];

describe.each(languages)("the app's words in $language", ({ texts }) => {
  it('are there for the same texts as in the other languages', () => {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(de).sort());
  });

  it('keep the places where values go', () => {
    const placesIn = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

    const broken = Object.entries(texts).filter(
      ([english, text]) => String(placesIn(english)) !== String(placesIn(text)),
    );

    expect(broken).toEqual([]);
  });
});

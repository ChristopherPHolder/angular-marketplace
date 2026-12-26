import { Chance } from './chance';
import { goodsOf } from './goods';
import { questionAbout, reviewsAbout, talkAbout } from './talk-about';
import { TALK_WORDS } from './talk-words';

describe(talkAbout, () => {
  const about = (type: string) => ({ goods: goodsOf(type) });
  const questionsAbout = (type: string, language: 'en' | 'de' | 'es') =>
    Array.from(
      { length: 30 },
      (_, number) =>
        questionAbout(about(type), language, new Chance(`${number}`)).question,
    );

  it('talks about what is sold, in the language of the market', () => {
    expect(questionsAbout('apartment', 'de')).toContain(
      'Bleibt die Küche drin?',
    );
    expect(questionsAbout('tractor', 'es')).toContain(
      '¿Pierde aceite por algún sitio?',
    );
    expect(questionsAbout('service', 'en')).toContain(
      'Do you bring the material?',
    );
    expect(questionsAbout('course', 'en')).toContain('Are there subtitles?');
    expect(questionsAbout('grocery', 'en')).toContain('How long does it keep?');
    expect(questionsAbout('shoe', 'en')).toContain('Can you also send it?');
  });

  it('answers a complaint differently from praise', () => {
    const reviews = Array.from({ length: 20 }, (_, number) =>
      reviewsAbout(about('shoe'), 'en', new Chance(`${number}`)),
    ).flat();

    for (const { stars, answer } of reviews) {
      expect(answer.startsWith('Thank you')).toBe(stars > 3);
    }
    expect(new Set(reviews.map(({ stars }) => stars)).size).toBeGreaterThan(2);
  });

  it('says everything in every language', () => {
    const all = JSON.stringify(TALK_WORDS);

    expect(all).not.toContain('""');
    for (const { talks } of Object.values(TALK_WORDS)) {
      for (const { said } of talks) expect(said.length).toBeGreaterThan(1);
    }
  });
});

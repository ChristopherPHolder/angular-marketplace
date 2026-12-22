import { cleanBlocks } from '@marketplace/core/editor/util';
import { MADE_UP_ARTICLES, articleAbout, guideBlocks } from './article-about';
import { draw } from './artwork';
import { goodsOf } from './goods';
import type { Language } from './languages';

const about = (language: Language) => ({
  name: 'Harbour',
  goods: goodsOf('chair'),
  label: 'Chair',
  language,
});

describe(articleAbout, () => {
  it.each(['en', 'de', 'es'] as const)(
    'leaves no word open in %s',
    (language) => {
      for (let number = 0; number < MADE_UP_ARTICLES; number++) {
        expect(
          JSON.stringify(articleAbout(about(language), number)),
        ).not.toMatch(/\{\w+\}/);
      }
    },
  );

  it('makes blocks nobody has to repair', () => {
    for (let number = 0; number < MADE_UP_ARTICLES; number++) {
      const { body } = articleAbout(about('de'), number);
      expect(cleanBlocks(body)).toEqual(body);
    }
  });

  it('is the same article in another language', () => {
    const [english, german] = [
      articleAbout(about('en'), 0),
      articleAbout(about('de'), 0),
    ];

    expect([english.title, german.title]).toEqual(['About us', 'Über uns']);
    expect(german.body.map(({ kind }) => kind)).toEqual(
      english.body.map(({ kind }) => kind),
    );
  });
});

describe(guideBlocks, () => {
  const picture = draw({ motif: 'chair', hue: 20, alt: '' });
  const sections = [
    { heading: 'Sit down', text: 'Slowly.' },
    { heading: 'Stand up', text: 'Even slower.' },
  ];
  const guide = { title: 'Chairs', topic: 'Buying', summary: '', sections };

  it('puts a picture between the sections of an article', () => {
    const kinds = guideBlocks({ ...guide, kind: 'article' }, picture).map(
      ({ kind }) => kind,
    );

    expect(kinds).toEqual(['heading', 'text', 'picture', 'heading', 'text']);
  });

  it('makes steps of a checklist', () => {
    expect(guideBlocks({ ...guide, kind: 'checklist' }, picture)).toMatchObject(
      [
        {
          kind: 'steps',
          items: [{ title: 'Sit down' }, { title: 'Stand up' }],
        },
      ],
    );
  });
});

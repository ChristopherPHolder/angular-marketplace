import { goodsOf } from './goods';
import { guideAbout } from './guide-about';

const chairs = { goods: goodsOf('furniture'), label: 'Furniture' };

describe(guideAbout, () => {
  it('speaks of several, in the language of the market', () => {
    expect(guideAbout({ ...chairs, language: 'en' }, 0).title).toBe(
      'How to choose chairs',
    );
    expect(guideAbout({ ...chairs, language: 'de' }, 0).title).toBe(
      'Stühle: So wählen Sie richtig',
    );
    expect(guideAbout({ ...chairs, language: 'es' }, 0).title).toBe(
      'Cómo elegir sillas',
    );
  });

  it('says where an event is', () => {
    expect(guideAbout({ ...chairs, language: 'en' }, 3)).toMatchObject({
      kind: 'event',
      title: 'Sunday market in Eastmere: chairs and coffee',
      place: 'The Green Door, Eastmere',
    });
  });

  it('gives concerts and courses events of their own', () => {
    const concert = { goods: goodsOf('concert ticket'), label: 'Tickets' };
    const course = { goods: goodsOf('course'), label: 'Courses' };

    expect(guideAbout({ ...concert, language: 'de' }, 3).title).toBe(
      'Spätkonzert in Eastmere: vier Bands, eine Bühne',
    );
    expect(guideAbout({ ...course, language: 'en' }, 3).title).toBe(
      'Open day in Eastmere: sit in on a lesson',
    );
  });

  it('takes the word of the market for what it doesn’t know', () => {
    const kites = { goods: goodsOf('kites'), label: 'Kites' };

    expect(guideAbout({ ...kites, language: 'en' }, 0).title).toBe(
      'How to choose kites',
    );
  });

  it('never writes the same twice in the first sixty', () => {
    const titles = Array.from(
      { length: 60 },
      (_, number) => guideAbout({ ...chairs, language: 'en' }, number).title,
    );

    expect(new Set(titles).size).toBe(60);
  });
});

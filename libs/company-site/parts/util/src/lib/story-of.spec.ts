import { storyOf } from './story-of';

describe(storyOf, () => {
  it('opens with its title, and ends with where to go next', () => {
    const { slots } = storyOf({
      opening: { heading: 'We sail' },
      main: ['about/principles', ['about/milestones', { heading: 'Log' }]],
    });

    expect(widgetsIn(slots['hero'])).toEqual([
      { widget: 'company-site/home/opening', options: { heading: 'We sail' } },
    ]);
    expect(widgetsIn(slots['main'])).toEqual([
      { widget: 'company-site/about/principles' },
      { widget: 'company-site/about/milestones', options: { heading: 'Log' } },
    ]);
    expect(widgetsIn(slots['extra'])).toEqual([
      { widget: 'company-site/home/ways-on' },
    ]);
  });

  it('can end in its own way', () => {
    const { slots } = storyOf({ opening: {}, main: [], end: ['contact/call'] });

    expect(widgetsIn(slots['extra'])).toEqual([
      { widget: 'company-site/contact/call' },
    ]);
  });

  const widgetsIn = (sections: ReturnType<typeof storyOf>['slots'][string]) =>
    sections.flatMap(({ widgets }) => widgets);
});

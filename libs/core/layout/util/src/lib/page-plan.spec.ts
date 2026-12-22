import { labelOf, planPage, readTemplate } from './page-plan';

describe(planPage, () => {
  it('leaves out sections and slots with nothing in them', () => {
    const map = { widget: 'listing/location/map', only: 'desktop' } as const;

    expect(
      planPage({
        template: 'compact',
        slots: {
          main: [
            { arrange: 'stack', widgets: [] },
            { arrange: 'swiper', widgets: [map] },
          ],
          side: [{ arrange: 'stack', widgets: [] }],
        },
      }),
    ).toMatchObject({
      template: { name: 'compact' },
      slots: { main: [{ arrangement: 'swiper', options: {}, widgets: [map] }] },
    });
  });
});

describe(readTemplate, () => {
  it('lets a page say which kind of template it means', () => {
    expect(readTemplate('personal/tabs')).toEqual({
      kinds: ['personal'],
      name: 'tabs',
    });
  });
});

describe(labelOf, () => {
  it('reads the name of the widget when there is no label', () => {
    expect(labelOf({ widget: 'listing/details/key-facts' })).toBe('Key facts');
  });
});

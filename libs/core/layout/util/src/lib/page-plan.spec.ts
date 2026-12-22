import { labelOf, planPage, readTemplate } from './page-plan';

describe(planPage, () => {
  it('takes the version of each screen', () => {
    const page = {
      template: { phone: 'compact', desktop: 'two-columns' },
      slots: {
        main: [
          {
            arrange: { phone: 'swiper', desktop: 'columns' },
            widgets: [{ widget: 'listing/details/gallery' }],
          },
        ],
      },
    };

    expect(planPage(page, 'phone')).toMatchObject({
      template: { name: 'compact' },
      slots: { main: [{ arrangement: 'swiper' }] },
    });
    expect(planPage(page, 'desktop')).toMatchObject({
      template: { name: 'two-columns' },
      slots: { main: [{ arrangement: 'columns' }] },
    });
  });

  it('leaves out what is meant for the other screen, and slots without anything', () => {
    const share = { widget: 'listing/details/share-menu' };
    const map = { widget: 'listing/location/map', only: 'desktop' } as const;

    const { slots } = planPage(
      {
        template: 'compact',
        slots: {
          main: [{ arrange: 'stack', widgets: [map, share] }],
          side: [{ arrange: 'stack', widgets: [map] }],
        },
      },
      'phone',
    );

    expect(slots).toEqual({
      main: [{ arrangement: 'stack', options: {}, widgets: [share] }],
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

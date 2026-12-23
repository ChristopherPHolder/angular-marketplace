import { OF_THE_LISTING } from '@marketplace/core/configuration/util';
import { fitSlots, labelOf, planPage } from './page-plan';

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
      slots: {
        main: [{ arrangement: 'swiper', widgets: [{ placement: map }] }],
      },
    });
  });

  it('keeps sections inside of others, and none that are empty', () => {
    const map = { widget: 'listing/location/map' };
    const main = [
      {
        arrange: 'tabs',
        widgets: [],
        sections: [
          { arrange: 'stack', widgets: [] },
          { arrange: 'columns', label: 'Where it is', widgets: [map] },
        ],
      },
      {
        arrange: 'tabs',
        widgets: [],
        sections: [{ arrange: 'stack', widgets: [] }],
      },
    ];

    const { slots } = planPage({ template: 'compact', slots: { main } });

    expect(slots['main']).toHaveLength(1);
    expect(slots['main'][0].sections).toMatchObject([
      {
        name: 'main-0-s1',
        label: 'Where it is',
        widgets: [{ id: 'main-0-s1-0', placement: map }],
      },
    ]);
  });

  it('leaves out what is not for this person, without renaming the others', () => {
    const main = [
      {
        arrange: 'stack',
        widgets: [
          { widget: 'a/a/one', when: { signedIn: true } },
          { widget: 'a/a/two' },
        ],
      },
      {
        arrange: 'stack',
        when: { signedIn: true },
        widgets: [{ widget: 'a/a/three' }],
      },
    ];
    const page = { template: 'compact', slots: { main } };

    const { slots } = planPage(page, {}, (when) => !when?.signedIn);

    expect(slots['main']).toHaveLength(1);
    expect(slots['main'][0].widgets).toEqual([
      { id: 'main-0-1', placement: { widget: 'a/a/two' } },
    ]);
  });

  it('lets a page say which kind of template it means', () => {
    const { template } = planPage({ template: 'personal/tabs', slots: {} });

    expect(template).toEqual({ kinds: ['personal'], name: 'tabs' });
  });
});

describe('what the kind of listing brings', () => {
  const stack = (...widgets: string[]) => ({
    arrange: 'stack',
    widgets: widgets.map((widget) => ({ widget })),
  });
  const seats = { main: [stack('product/seating/seat-map')] };

  it('stands where the market made room for it', () => {
    const main = [
      stack('listing/details/description'),
      { arrange: OF_THE_LISTING, widgets: [] },
      stack('listing/reviews/review-list'),
    ];

    expect(widgetsIn(planPage({ template: '', slots: { main } }, seats))).toBe(
      'main: listing/details/description, product/seating/seat-map, listing/reviews/review-list',
    );
  });

  it('comes last without such a place, also in a slot the market left empty', () => {
    const slots = { side: [stack('listing/details/key-facts')] };
    const added = { ...seats, side: [stack('product/scales/level')] };

    expect(widgetsIn(planPage({ template: '', slots }, added))).toBe(
      'side: listing/details/key-facts, product/scales/level; main: product/seating/seat-map',
    );
  });

  it('joins the main slot when the template lacks the one it is for', () => {
    const added = { ...seats, side: [stack('product/scales/level')] };

    expect(fitSlots(added, ['media', 'main'])).toEqual({
      main: [stack('product/seating/seat-map'), stack('product/scales/level')],
    });
  });

  it("leaves the names of the market's own sections as they are", () => {
    const main = [
      { arrange: OF_THE_LISTING, widgets: [] },
      stack('listing/reviews/review-list'),
    ];
    const page = { template: '', slots: { main } };

    expect(planPage(page).slots['main']).toMatchObject([{ name: 'main-1' }]);
    expect(planPage(page, seats).slots['main']).toMatchObject([
      { name: 'main-of-the-listing-0', isOfTheListing: true },
      { name: 'main-1' },
    ]);
  });

  function widgetsIn({ slots }: ReturnType<typeof planPage>) {
    return Object.entries(slots)
      .map(([slot, sections]) => {
        const widgets = sections.flatMap((section) => section.widgets);
        return `${slot}: ${widgets.map(({ placement }) => placement.widget).join(', ')}`;
      })
      .join('; ');
  }
});

describe(labelOf, () => {
  it('reads the name of the widget when there is no label', () => {
    expect(labelOf({ widget: 'listing/details/key-facts' })).toBe('Key facts');
  });
});

import { SharedOnPage, missingOnPage } from './missing-on-page';

describe(missingOnPage, () => {
  const WIDGETS: Readonly<Record<string, SharedOnPage>> = {
    'listing/variants/picker': { shares: ['VARIANT'] },
    'listing/details/gallery': { reads: ['VARIANT'] },
    'services/finance/monthly-cost': { needs: ['PRICE'], reads: ['VARIANT'] },
  };
  const missing = (...sections: readonly (readonly string[])[]) =>
    missingOnPage(
      {
        main: sections.map((names) => ({
          arrange: 'stack',
          widgets: names.map((widget) => ({ widget })),
        })),
      },
      (widget) => WIDGETS[widget],
    );

  it('names what a widget needs or reads and nobody shares', () => {
    expect(
      missing(['listing/details/gallery', 'services/finance/monthly-cost']),
    ).toEqual([
      { widget: 'listing/details/gallery', key: 'VARIANT', isNeeded: false },
      { widget: 'services/finance/monthly-cost', key: 'PRICE', isNeeded: true },
      {
        widget: 'services/finance/monthly-cost',
        key: 'VARIANT',
        isNeeded: false,
      },
    ]);
  });

  it('is content with a widget anywhere on the page', () => {
    expect(
      missing(['listing/details/gallery'], ['listing/variants/picker']),
    ).toEqual([]);
  });

  it('expects nothing from a widget it does not know', () => {
    expect(missing(['someone/elses/widget'])).toEqual([]);
  });
});

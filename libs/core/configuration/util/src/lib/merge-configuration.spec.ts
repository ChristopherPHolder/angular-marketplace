import { mergeConfiguration } from './merge-configuration';

describe(mergeConfiguration, () => {
  it('lets a later layer win', () => {
    const { theme } = mergeConfiguration(
      { theme: { 'color-primary': 'black', radius: '4px' } },
      { theme: { 'color-primary': 'green' } },
    );

    expect(theme).toEqual({ 'color-primary': 'green', radius: '4px' });
  });

  it('replaces lists instead of combining them', () => {
    const { modules } = mergeConfiguration(
      { modules: ['purchase/bag', 'listing/reviews'] },
      { modules: ['purchase/offers'] },
    );

    expect(modules).toEqual(['purchase/offers']);
  });

  it('keeps the other settings of a page when one changes', () => {
    const { pages } = mergeConfiguration(
      { pages: { details: { template: 'tabs', slots: { main: [] } } } },
      { pages: { details: { template: 'compact', slots: {} } } },
    );

    expect(pages).toEqual({
      details: { template: 'compact', slots: { main: [] } },
    });
  });

  it('leaves the layers as they were', () => {
    const preset = { theme: { radius: '4px' } };

    mergeConfiguration(preset, { theme: { radius: '0' } });

    expect(preset).toEqual({ theme: { radius: '4px' } });
  });
});

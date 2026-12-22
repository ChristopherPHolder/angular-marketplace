import { readLayer } from './read-layer';

describe(readLayer, () => {
  it('keeps what it can use', () => {
    const layer = {
      name: 'Sole Trade',
      language: 'pt-BR',
      frame: { phone: 'bottom-tabs', desktop: 'side-menu' },
      modules: ['purchase/bag'],
    };

    expect(readLayer(layer)).toEqual(layer);
  });

  it('leaves out settings that would break the app', () => {
    const layer = {
      name: 'Sole Trade',
      language: 'not a language',
      currency: '€',
      modules: 'purchase/bag',
      theme: ['#000'],
      pages: null,
    };

    expect(readLayer(layer)).toEqual({ name: 'Sole Trade' });
  });

  it('leaves out settings it has never heard of', () => {
    expect(readLayer({ script: 'alert(1)' })).toEqual({});
  });

  it('survives an answer that is not a configuration', () => {
    expect(readLayer('<html>')).toEqual({});
  });
});

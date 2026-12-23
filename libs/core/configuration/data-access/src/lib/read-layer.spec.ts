import { readLayer } from './read-layer';

describe(readLayer, () => {
  it('keeps what it can use', () => {
    const layer = {
      name: 'Sole Trade',
      language: 'pt-BR',
      frame: 'side-menu',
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
      frame: ['bottom-tabs'],
    };

    expect(readLayer(layer)).toEqual({ name: 'Sole Trade' });
  });

  it('keeps the rules of a market when all of them are some', () => {
    const rules = { 'purchase/contracts': { returnDays: 30 } };

    expect(readLayer({ rules })).toEqual({ rules });
    expect(
      readLayer({ rules: { ...rules, 'purchase/checkout': 'none' } }),
    ).toEqual({});
  });

  it('leaves out a kind of listing nobody can use, and slots that are none', () => {
    const boat = { label: 'Boat', attributes: [] };
    const slots = { main: [{ arrange: 'stack', widgets: [] }] };

    expect(
      readLayer({
        catalog: {
          boat: { ...boat, slots },
          canoe: { ...boat, slots: { main: 'stack' } },
          raft: { label: 'Raft' },
        },
      }),
    ).toEqual({
      catalog: { boat: { ...boat, slots }, canoe: { ...boat, slots: {} } },
    });
  });

  it('is as careful with what people own', () => {
    const bike = { label: 'Bike', attributes: [] };

    expect(readLayer({ things: { bike, boat: 'a boat' } })).toEqual({
      things: { bike },
    });
    expect(readLayer({ things: ['bike'] })).toEqual({});
  });

  it('lets something go with everything when it can’t read with what', () => {
    const bike = { label: 'Bike', attributes: [] };

    expect(
      readLayer({ things: { bike: { ...bike, goesWith: ['tyre'] } } }),
    ).toEqual({ things: { bike: { ...bike, goesWith: ['tyre'] } } });
    expect(
      readLayer({ things: { bike: { ...bike, goesWith: [{ all: true }] } } }),
    ).toEqual({ things: { bike } });
  });

  it('leaves out settings it has never heard of', () => {
    expect(readLayer({ script: 'alert(1)' })).toEqual({});
  });

  it('survives an answer that is not a configuration', () => {
    expect(readLayer('<html>')).toEqual({});
  });
});

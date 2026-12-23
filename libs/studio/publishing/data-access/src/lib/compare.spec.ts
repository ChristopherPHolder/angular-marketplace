import { marketMother } from '@marketplace/core/configuration/testing';
import {
  MarketConfiguration,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import { SectionName } from '@marketplace/studio/markets/data-access';
import { compare } from './compare';

describe(compare, () => {
  it('names a color, and what it was', () => {
    expect(
      changesOf(
        'theme',
        { theme: { 'color-primary': '#111111', radius: '4px' } },
        { theme: { 'color-primary': '#222222', radius: '4px' } },
      ),
    ).toEqual([{ what: 'Color primary', before: '#111111', after: '#222222' }]);
  });

  it('tells what comes and what goes', () => {
    expect(
      changesOf('modules', { modules: ['a', 'b'] }, { modules: ['b', 'c'] }),
    ).toEqual([
      { what: '', after: 'The c' },
      { what: '', before: 'The a' },
    ]);
  });

  it('names the widgets that are new on a page', () => {
    expect(
      changesOf(
        'pages',
        { pages: { start: pageWith('hero') } },
        { pages: { start: pageWith('hero', 'deals') } },
      ),
    ).toEqual([{ what: 'The start', after: 'The deals' }]);
  });

  it('says that a page is different when only something small is', () => {
    const page = pageWith('hero');

    expect(
      changesOf(
        'pages',
        { pages: { start: page } },
        { pages: { start: { ...page, options: { width: 'wide' } } } },
      ),
    ).toEqual([{ what: 'The start' }]);
  });

  it('notices when only the order of a menu is different', () => {
    const home = { label: 'Home', path: '' };
    const saved = { label: 'Saved', path: 'discovery/saved' };

    expect(
      changesOf(
        'navigation',
        { navigation: [home, saved] },
        { navigation: [saved, home] },
      ),
    ).toEqual([{ what: 'Order', before: 'Home, Saved', after: 'Saved, Home' }]);
  });

  it.each(['catalog', 'things'] as const)(
    'names a new field in %s',
    (section) => {
      const size = { name: 'size', label: 'Size', type: 'single-choice' };

      expect(
        changesOf(
          section,
          { [section]: { shoe: { label: 'Shoe', attributes: [] } } },
          { [section]: { shoe: { label: 'Shoe', attributes: [size] } } },
        ),
      ).toEqual([{ what: 'Shoe', after: 'Size' }]);
    },
  );

  it('knows that a market asks what people own for the first time', () => {
    const bike = { label: 'Bike', attributes: [] };

    expect(changesOf('things', {}, { things: { bike } })).toEqual([
      { what: '', after: 'Bike' },
    ]);
  });

  it('says what else something people own goes with', () => {
    const bike = { label: 'Bike', attributes: [] };

    expect(
      changesOf(
        'things',
        { things: { bike } },
        { things: { bike: { ...bike, goesWith: ['sneaker'] } } },
      ),
    ).toEqual([
      {
        what: 'Bike: What it goes with',
        before: 'Everything',
        after: 'Sneaker',
      },
    ]);
  });

  it('finds the way to what is new deep inside', () => {
    const fees = (percent: number) => ({
      selling: { fees: [{ name: 'Shoes', kinds: ['shoe', 'boot'], percent }] },
    });

    expect(changesOf('selling', fees(8), fees(7))).toEqual([
      { what: 'Fees: Shoes: Percent', before: '8', after: '7' },
    ]);
    expect(changesOf('selling', {}, fees(7))).toHaveLength(2);
  });

  it('says which domain does business differently', () => {
    expect(
      changesOf(
        'rules',
        { rules: { 'purchase/contracts': { warranty: 12, returns: 14 } } },
        { rules: { 'purchase/contracts': { warranty: 6, returns: 14 } } },
      ),
    ).toEqual([
      { what: 'The purchase/contracts: Warranty', before: '12', after: '6' },
    ]);
  });

  const changesOf = (
    section: SectionName,
    before: Partial<MarketConfiguration>,
    after: Partial<MarketConfiguration>,
  ) =>
    compare(
      section,
      { ...marketMother.sneakers(), ...before },
      { ...marketMother.sneakers(), ...after },
      (name) => `The ${name}`,
    );

  const pageWith = (...widgets: readonly string[]): PageConfiguration => ({
    template: 'magazine',
    slots: {
      main: [
        { arrange: 'stack', widgets: widgets.map((widget) => ({ widget })) },
      ],
    },
  });
});

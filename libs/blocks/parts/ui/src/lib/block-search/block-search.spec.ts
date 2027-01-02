import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { BlockSearch } from '../block-search/block-search';

const where = (options: readonly string[]) => ({
  name: 'state',
  label: 'Where',
  type: 'single-choice',
  options,
});
const CATALOG = {
  boat: {
    label: 'Boats',
    attributes: [
      {
        name: 'make',
        label: 'Make',
        type: 'single-choice',
        options: ['Comet | Sons', 'Orrin'],
      },
      { name: 'power', label: 'Power', type: 'measurement', unit: 'hp' },
      where(['North', 'South']),
    ],
  },
  engine: { label: 'Engines', attributes: [where(['South', 'West'])] },
};

describe(BlockSearch, () => {
  it('leads to what somebody looks for', async () => {
    mountSearch();
    const user = userEvent.setup();

    await user.type(
      await screen.findByRole('searchbox', { name: 'Search' }),
      ' oak bench {enter}',
    );

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results?q=oak%20bench');
  });

  it('works as a plain form before the page is ready', async () => {
    mountSearch();

    await expect
      .poll(() => screen.getByRole('search').getAttribute('action'))
      .toBe('/wheels/search/results');
  });

  it('asks what the market wants to know instead', async () => {
    mountSearch({ asks: ['make', 'power', 'state'] });
    const user = userEvent.setup();

    await user.selectOptions(
      await screen.findByRole('combobox', { name: 'Make' }),
      screen.getByRole('option', { name: 'Comet | Sons' }),
    );
    expect(screen.queryByRole('searchbox')).toBeNull();
    expect(screen.queryByRole('combobox', { name: 'Power' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await expect
      .poll(() => TestBed.inject(Router).parseUrl(TestBed.inject(Router).url))
      .toMatchObject({ queryParams: { 'f.make': 'Comet %7C Sons' } });
  });

  it('searches for words and answers together', async () => {
    mountSearch({ asks: ['make'], withWords: true });
    const user = userEvent.setup();

    await user.selectOptions(
      await screen.findByRole('combobox', { name: 'Make' }),
      'Orrin',
    );
    await user.type(screen.getByRole('searchbox'), 'red{enter}');

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results?q=red&f.make=Orrin');
  });

  it('offers the choices of every kind of listing once', async () => {
    mountSearch({ asks: ['state'] });

    const state = await screen.findByRole('combobox', { name: 'Where' });

    expect(
      [...state.querySelectorAll('option')].map((one) => one.label),
    ).toEqual(['Where', 'North', 'South', 'West']);
  });

  function mountSearch({
    asks = [],
    withWords = false,
  }: { readonly asks?: string[]; readonly withWords?: boolean } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', catalog: CATALOG }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(BlockSearch, {
      bindings: [
        inputBinding('asks', () => asks),
        inputBinding('withWords', () => withWords),
      ],
    });
  }
});

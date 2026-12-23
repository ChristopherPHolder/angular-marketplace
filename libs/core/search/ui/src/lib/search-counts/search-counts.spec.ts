import { inputBinding, twoWayBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  apartment,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FilterValues } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { Facet } from '@marketplace/core/search/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchCounts } from './search-counts';

const facets: readonly Facet[] = [
  { name: 'type', options: [{ value: 'apartment', count: 12 }] },
  {
    name: 'heating',
    options: [
      { value: 'Gas', count: 0 },
      { value: 'Heat pump', count: 40 },
    ],
  },
];

describe(SearchCounts, () => {
  it('starts with what most of them are, in the words of the catalog', async () => {
    mountCounts();

    await screen.findByText('Apartment');
    expect(readOptions()).toEqual(['Heat pump40', 'Apartment12']);
  });

  it('narrows down with one press, and back with another', async () => {
    const { filters } = mountCounts();
    const option = await screen.findByRole('button', { name: /Heat pump/ });

    await userEvent.click(option);
    expect(filters()).toEqual({ heating: ['Heat pump'] });

    await userEvent.click(option);
    expect(filters()).toEqual({ heating: [] });
  });

  it('keeps what somebody chose, even when nothing is left of it', async () => {
    mountCounts({ heating: ['Gas'] });

    await screen.findByText('Apartment');
    expect(readOptions()).toContain('Gas0');
  });
});

const readOptions = () =>
  screen
    .getAllByRole('button')
    .map(({ textContent }) => textContent.replaceAll(/\s+/g, ' ').trim())
    .map((text) => text.replace(/ (\d+)$/, '$1'));

function mountCounts(chosen: FilterValues = {}) {
  const filters = signal(chosen);
  TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
  useMarket({ market: 'wheels', catalog: { apartment } });
  TestBed.createComponent(SearchCounts, {
    bindings: [
      inputBinding('facets', () => facets),
      twoWayBinding('filters', filters),
    ],
  });
  return { filters };
}

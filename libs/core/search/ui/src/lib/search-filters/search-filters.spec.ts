import { signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  apartment,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FilterValues } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchFilters } from './search-filters';

describe(SearchFilters, () => {
  it('says how many are set, and takes them all away', async () => {
    const { filters } = mountFilters({
      heating: ['Gas'],
      price: { min: 100 },
      rooms: [],
    });

    expect(
      await screen.findByRole('button', { name: /^Filters\s*2$/ }),
    ).toBeInstanceOf(HTMLElement);
    await userEvent.click(screen.getByRole('button', { name: 'Clear all' }));

    expect(filters()).toEqual({});
    expect(screen.queryByRole('button', { name: 'Clear all' })).toBeNull();
  });

  it('can be opened where it is folded away', async () => {
    mountFilters({});
    const toggle = await screen.findByRole('button', { name: 'Filters' });

    await userEvent.click(toggle);

    expect(toggle.ariaExpanded).toBe('true');
  });
});

function mountFilters(chosen: FilterValues) {
  const filters = signal(chosen);
  TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
  useMarket({ market: 'wheels', catalog: { apartment } });
  TestBed.createComponent(SearchFilters, {
    bindings: [twoWayBinding('filters', filters)],
  });
  return { filters };
}

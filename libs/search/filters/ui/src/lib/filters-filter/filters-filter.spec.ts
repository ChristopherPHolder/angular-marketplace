import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FiltersFilter } from '../filters-filter/filters-filter';

describe(FiltersFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountFiltersFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Hidden' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['hidden'], ['']]);
  });

  function mountFiltersFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(FiltersFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

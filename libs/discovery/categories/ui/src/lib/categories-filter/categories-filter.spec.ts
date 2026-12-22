import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CategoriesFilter } from '../categories-filter/categories-filter';

describe(CategoriesFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountCategoriesFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Hidden' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['hidden'], ['']]);
  });

  function mountCategoriesFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(CategoriesFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

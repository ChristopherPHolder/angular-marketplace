import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NumberSearchFilter } from '../number-search-filter/number-search-filter';

describe(NumberSearchFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountNumberSearchFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountNumberSearchFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(NumberSearchFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

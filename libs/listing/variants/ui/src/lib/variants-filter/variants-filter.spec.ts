import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VariantsFilter } from '../variants-filter/variants-filter';

describe(VariantsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountVariantsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountVariantsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(VariantsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

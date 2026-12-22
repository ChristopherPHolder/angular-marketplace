import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DetailsFilter } from '../details-filter/details-filter';

describe(DetailsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountDetailsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountDetailsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(DetailsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

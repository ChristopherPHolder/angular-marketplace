import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { EscrowFilter } from '../escrow-filter/escrow-filter';

describe(EscrowFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountEscrowFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Reserved' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['authorized'], ['']]);
  });

  function mountEscrowFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(EscrowFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

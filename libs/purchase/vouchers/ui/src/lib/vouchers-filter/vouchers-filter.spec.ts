import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VouchersFilter } from '../vouchers-filter/vouchers-filter';

describe(VouchersFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountVouchersFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Planned' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['planned'], ['']]);
  });

  function mountVouchersFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(VouchersFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

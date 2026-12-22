import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ReservationsFilter } from '../reservations-filter/reservations-filter';

describe(ReservationsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountReservationsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Confirmed' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['confirmed'], ['']]);
  });

  function mountReservationsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ReservationsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});

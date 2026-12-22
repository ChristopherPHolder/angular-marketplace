import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BookingStatus } from '@marketplace/entities/booking/model';
import { ReservationsNextSteps } from '../reservations-next-steps/reservations-next-steps';

describe(ReservationsNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountReservationsNextSteps(['confirmed']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('confirmed');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountReservationsNextSteps(['cancelled']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
  });

  function mountReservationsNextSteps(statuses: readonly BookingStatus[]) {
    const chosen = vi.fn<(status: BookingStatus) => void>();
    TestBed.createComponent(ReservationsNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});

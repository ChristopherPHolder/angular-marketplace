import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BookingStatus } from '@marketplace/entities/booking/model';
import { ViewingsNextSteps } from '../viewings-next-steps/viewings-next-steps';

describe(ViewingsNextSteps, () => {
  it('says which step was chosen', async () => {
    const chosen = mountViewingsNextSteps(['confirmed']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm' }),
    );
    expect(chosen).toHaveBeenCalledExactlyOnceWith('confirmed');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountViewingsNextSteps(['declined']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Decline' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    expect(chosen).not.toHaveBeenCalled();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  function mountViewingsNextSteps(statuses: readonly BookingStatus[]) {
    const chosen = vi.fn<(status: BookingStatus) => void>();
    TestBed.createComponent(ViewingsNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});

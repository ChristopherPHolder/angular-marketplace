import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NotificationStatus } from '@marketplace/entities/notification/model';
import { AlertsNextSteps } from '../alerts-next-steps/alerts-next-steps';

describe(AlertsNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountAlertsNextSteps(['read']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('read');
  });

  function mountAlertsNextSteps(statuses: readonly NotificationStatus[]) {
    const chosen = vi.fn<(status: NotificationStatus) => void>();
    TestBed.createComponent(AlertsNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});

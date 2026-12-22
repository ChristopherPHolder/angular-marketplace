import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NotificationStatus } from '@marketplace/entities/notification/model';
import { SavedSearchesNextSteps } from '../saved-searches-next-steps/saved-searches-next-steps';

describe(SavedSearchesNextSteps, () => {
  it('offers only what is possible now', async () => {
    const chosen = mountSavedSearchesNextSteps(['read']);

    await userEvent.click(await screen.findByRole('button'));
    expect(chosen).toHaveBeenCalledExactlyOnceWith('read');
  });

  function mountSavedSearchesNextSteps(
    statuses: readonly NotificationStatus[],
  ) {
    const chosen = vi.fn<(status: NotificationStatus) => void>();
    TestBed.createComponent(SavedSearchesNextSteps, {
      bindings: [
        inputBinding('statuses', () => statuses),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});

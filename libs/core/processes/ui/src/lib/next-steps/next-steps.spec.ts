import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NextSteps } from './next-steps';

describe(NextSteps, () => {
  it('does what was chosen at once', async () => {
    const chosen = mountSteps();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept' }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('accepted');
  });

  it('asks before something people may regret', async () => {
    const chosen = mountSteps();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Decline' }),
    );
    expect(chosen).not.toHaveBeenCalled();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('declined');
  });

  it('leaves everything as it was after a no', async () => {
    const chosen = mountSteps();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Decline' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'No, leave it' }),
    );

    await expect.poll(() => screen.queryByRole('alertdialog')).toBeNull();
    expect(chosen).not.toHaveBeenCalled();
  });

  function mountSteps() {
    const chosen = vi.fn<(value: string) => void>();
    TestBed.createComponent(NextSteps, {
      bindings: [
        inputBinding('steps', () => [
          { value: 'accepted', label: 'Accept' },
          { value: 'declined', label: 'Decline', isFinal: true },
        ]),
        outputBinding('chosen', chosen),
      ],
    });
    return chosen;
  }
});

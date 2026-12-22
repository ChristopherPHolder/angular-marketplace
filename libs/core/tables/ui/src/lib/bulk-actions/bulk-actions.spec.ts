import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BulkActions } from './bulk-actions';

describe(BulkActions, () => {
  it('takes a step with those that can take it', async () => {
    const { moved } = mountActions();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept (2)' }),
    );

    expect(moved).toHaveBeenCalledExactlyOnceWith('accepted');
  });

  it('removes only after asking', async () => {
    const { removed } = mountActions();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    expect(removed).not.toHaveBeenCalled();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    expect(removed).toHaveBeenCalledOnce();
  });

  function mountActions() {
    const moved = vi.fn<(value: string) => void>();
    const removed = vi.fn<() => void>();
    TestBed.createComponent(BulkActions, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('steps', () => [
          { value: 'accepted', label: 'Accept', count: 2 },
        ]),
        outputBinding('moved', moved),
        outputBinding('removed', removed),
      ],
    });
    return { moved, removed };
  }
});

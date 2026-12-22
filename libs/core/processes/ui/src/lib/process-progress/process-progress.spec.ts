import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  DEPOSIT_PROCESS,
  processRunMother,
} from '@marketplace/core/processes/testing';
import { movesFor, progressOf } from '@marketplace/core/processes/util';
import { ProcessProgress } from './process-progress';

describe(ProcessProgress, () => {
  it('shows what happened, where we are and what is ahead', async () => {
    mountProgress();

    await expect
      .poll(() => screen.queryAllByRole('listitem').map(readItem))
      .toEqual([
        'Requested Mar 1, 2026',
        'Accepted Mar 2, 2026',
        'Viewing',
        'Paid',
      ]);
    expect(readItem(screen.getByRole('listitem', { current: 'step' }))).toBe(
      'Accepted Mar 2, 2026',
    );
  });

  it('asks for the next move once', async () => {
    const { moved, busyWith } = mountProgress();
    const pay = await screen.findByRole('button', { name: 'Pay' });

    await userEvent.click(pay);
    busyWith.set('pay');
    await expect.poll(() => pay.getAttribute('aria-busy')).toBe('true');
    await userEvent.click(pay);

    expect(moved).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ name: 'pay', to: 'paid' }),
    );
  });

  function readItem(item: HTMLElement) {
    return item.textContent.replace(/\s+/g, ' ').trim();
  }

  function mountProgress() {
    const run = processRunMother.through('buyer', 'requested', 'accepted');
    const busyWith = signal<string | undefined>(undefined);
    const moved = vi.fn();
    TestBed.createComponent(ProcessProgress, {
      bindings: [
        inputBinding('steps', () => progressOf(DEPOSIT_PROCESS, run)),
        inputBinding('moves', () => movesFor(DEPOSIT_PROCESS, run, () => true)),
        inputBinding('busyWith', busyWith),
        outputBinding('move', moved),
      ],
    });
    return { moved, busyWith };
  }
});

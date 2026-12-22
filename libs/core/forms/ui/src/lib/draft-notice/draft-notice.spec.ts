import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DraftNotice } from './draft-notice';

describe(DraftNotice, () => {
  it('says from when the answers are, and lets people start over', async () => {
    const startedOver = mountNotice(Date.UTC(2026, 2, 9, 12));

    expect(
      await screen.findByText(/We kept your answers from Mar 9, 2026/),
    ).toBeInstanceOf(HTMLElement);
    await userEvent.click(screen.getByRole('button', { name: 'Start over' }));

    expect(startedOver).toHaveBeenCalledTimes(1);
  });

  it('goes away once somebody has read it', async () => {
    mountNotice(Date.UTC(2026, 2, 9, 12));

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });

  function mountNotice(savedAt: number) {
    const startedOver = vi.fn();
    TestBed.createComponent(DraftNotice, {
      bindings: [
        inputBinding('savedAt', () => savedAt),
        outputBinding('startedOver', startedOver),
      ],
    });
    return startedOver;
  }
});

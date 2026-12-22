import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Spinner } from './spinner';

describe(Spinner, () => {
  it('announces what is going on', async () => {
    mountSpinner('Saving your listing');

    const status = await screen.findByRole('status');

    await expect
      .poll(() => status.textContent?.trim())
      .toBe('Saving your listing');
  });

  it('stays silent next to a text that says it already', async () => {
    const { label } = mountSpinner('Saving');
    await screen.findByRole('status');

    label.set(undefined);

    await expect.poll(() => screen.queryByRole('status')).toBeNull();
  });

  it('waits before it appears', async () => {
    mountSpinner('Saving', 300);

    const status = await screen.findByRole('status');

    await expect.poll(() => status.style.animationDelay).toBe('300ms');
  });
});

function mountSpinner(initialLabel: string, delay = 0) {
  const label = signal<string | undefined>(initialLabel);

  TestBed.createComponent(Spinner, {
    bindings: [
      inputBinding('label', label),
      inputBinding('delay', () => delay),
    ],
  });

  return { label };
}

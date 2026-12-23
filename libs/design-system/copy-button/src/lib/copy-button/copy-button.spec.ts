import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CopyButton } from './copy-button';

describe(CopyButton, () => {
  it('copies, and says so', async () => {
    // Also gives this browser a clipboard.
    const user = userEvent.setup();
    showButton();

    await user.click(await screen.findByRole('button', { name: 'Copy' }));

    expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
    expect(await navigator.clipboard.readText()).toBe('LAMP-2026');
  });

  it('says what to do where a browser doesn’t allow it', async () => {
    const user = userEvent.setup({ writeToClipboard: false });
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
      new Error('Not allowed'),
    );
    showButton();

    await user.click(await screen.findByRole('button', { name: 'Copy' }));

    expect(
      await screen.findByRole('button', { name: 'Select it instead' }),
    ).toBeTruthy();
  });

  function showButton() {
    TestBed.createComponent(CopyButton, {
      bindings: [
        inputBinding('text', () => 'LAMP-2026'),
        inputBinding('label', () => 'Copy'),
        inputBinding('copiedLabel', () => 'Copied'),
        inputBinding('failedLabel', () => 'Select it instead'),
      ],
    });
  }
});

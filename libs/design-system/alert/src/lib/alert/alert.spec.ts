import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Alert, AlertTone } from './alert';

describe(Alert, () => {
  it('interrupts screen readers for a problem', async () => {
    const { tone } = mountAlert();

    tone.set('danger');

    expect((await screen.findByRole('alert')).textContent).toContain(
      'Payment failed',
    );
  });

  it('waits its turn for good news', async () => {
    const { tone } = mountAlert();

    tone.set('success');

    expect((await screen.findByRole('status')).textContent).toContain(
      'Payment failed',
    );
  });

  it('asks to be closed', async () => {
    const { closeLabel, closed } = mountAlert();
    closeLabel.set('Dismiss');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Dismiss' }),
    );

    expect(closed).toHaveBeenCalledOnce();
  });

  it('has no close button without a name for it', async () => {
    mountAlert();

    await screen.findByText('Payment failed');

    expect(screen.queryByRole('button')).toBeNull();
  });
});

function mountAlert() {
  const tone = signal<AlertTone>('info');
  const closeLabel = signal('');
  const closed = vi.fn<() => void>();

  TestBed.createComponent(Alert, {
    bindings: [
      inputBinding('tone', tone),
      inputBinding('heading', () => 'Payment failed'),
      inputBinding('closeLabel', closeLabel),
      outputBinding('closed', closed),
    ],
  });

  return { tone, closeLabel, closed };
}

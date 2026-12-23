import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ToastRegion } from '../toast-region/toast-region';
import { Toast } from './toast';

describe(Toast, () => {
  it('goes away by itself', async () => {
    useFakeTimers();
    mountToast();
    await vi.advanceTimersByTimeAsync(2900);
    expect(screen.queryByText('Saved')).not.toBeNull();

    await vi.advanceTimersByTimeAsync(200);

    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('waits while someone reads it', async () => {
    const user = useFakeTimers();
    mountToast();
    await vi.advanceTimersByTimeAsync(100);

    await user.hover(screen.getByText('Saved'));
    await vi.advanceTimersByTimeAsync(10_000);
    expect(screen.queryByText('Saved')).not.toBeNull();

    await user.unhover(screen.getByText('Saved'));
    await vi.advanceTimersByTimeAsync(3100);
    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('starts no new count after somebody read it', async () => {
    const user = useFakeTimers();
    mountToast();
    await vi.advanceTimersByTimeAsync(2500);

    await user.hover(screen.getByText('Saved'));
    await vi.advanceTimersByTimeAsync(10_000);
    await user.unhover(screen.getByText('Saved'));
    await vi.advanceTimersByTimeAsync(800);

    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('stays without a duration, until it is dismissed', async () => {
    const user = useFakeTimers();
    const { duration } = mountToast();
    duration.set(0);
    await vi.advanceTimersByTimeAsync(60_000);

    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    await vi.advanceTimersByTimeAsync(100);

    expect(screen.queryByText('Saved')).toBeNull();
  });

  it('interrupts only for problems', async () => {
    const { tone } = mountToast();
    await screen.findByRole('region', { name: 'Messages' });
    expect(screen.queryByRole('alert')).toBeNull();

    tone.set('danger');

    await screen.findByRole('alert');
  });
});

@Component({
  imports: [Toast, ToastRegion],
  template: `
    <ds-toast-region label="Messages">
      @if (shown()) {
        <ds-toast
          dismissLabel="Dismiss"
          [tone]="tone()"
          [duration]="duration()"
          (dismissed)="shown.set(false)"
        >
          Saved
        </ds-toast>
      }
    </ds-toast-region>
  `,
})
class ToastHost {
  readonly duration = signal(3000);
  readonly tone = signal<'success' | 'danger'>('success');
  protected readonly shown = signal(true);
}

function mountToast() {
  return TestBed.createComponent(ToastHost).componentInstance;
}

function useFakeTimers() {
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.useRealTimers();
  });
  return userEvent.setup({ advanceTimers: vi.advanceTimersByTimeAsync });
}

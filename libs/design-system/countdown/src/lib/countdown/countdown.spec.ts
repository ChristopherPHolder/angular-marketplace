import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Countdown } from './countdown';

describe(Countdown, () => {
  it('starts with the largest unit that is left', async () => {
    const { getTime } = await mountCountdown('2026-03-10T14:03:04Z');

    expect(getTime()).toBe('1 d 2 h 3 min 4 s');
  });

  it('counts down every second', async () => {
    const { getTime } = await mountCountdown('2026-03-09T12:01:01Z');
    expect(getTime()).toBe('1 min 1 s');

    await vi.advanceTimersByTimeAsync(2000);

    expect(getTime()).toBe('59 s');
  });

  it('says once that the time is up, and shows the content', async () => {
    const { finished, getTime } = await mountCountdown('2026-03-09T12:00:03Z');
    await vi.advanceTimersByTimeAsync(2000);
    expect(finished).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(3000);

    expect(finished).toHaveBeenCalledOnce();
    expect(getTime()).toBeUndefined();
    expect(screen.getByText('Sold')).toBeDefined();
  });

  it('starts again when there is more time', async () => {
    const { until, getTime } = await mountCountdown('2026-03-09T11:00:00Z');
    expect(getTime()).toBeUndefined();

    until.set('2026-03-09T12:00:30Z');
    await vi.advanceTimersByTimeAsync(20);

    expect(getTime()).toBe('30 s');
  });
});

/** It is noon on March 9, 2026. */
async function mountCountdown(end: string) {
  vi.useFakeTimers({ now: new Date('2026-03-09T12:00:00Z') });
  onTestFinished(() => {
    vi.useRealTimers();
  });
  const until = signal(end);
  const finished = vi.fn<() => void>();

  @Component({
    imports: [Countdown],
    template: `<ds-countdown
      [until]="until()"
      [labels]="labels"
      (finished)="finished()"
      >Sold</ds-countdown
    >`,
  })
  class Host {
    protected readonly until = until;
    protected readonly finished = finished;
    protected readonly labels = {
      days: 'd',
      hours: 'h',
      minutes: 'min',
      seconds: 's',
    };
  }

  TestBed.createComponent(Host);
  await vi.advanceTimersByTimeAsync(20);

  return {
    until,
    finished,
    getTime: () =>
      screen
        .queryByRole('timer')
        ?.textContent?.match(/\d+|[a-z]+/g)
        ?.join(' '),
  };
}

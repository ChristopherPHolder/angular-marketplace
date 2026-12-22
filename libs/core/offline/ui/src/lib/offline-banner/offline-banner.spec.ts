import { Service, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OfflineQueue, OfflineWrite } from '@marketplace/core/offline/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OfflineBanner } from './offline-banner';

describe(OfflineBanner, () => {
  const change: OfflineWrite = { method: 'PUT', path: 'bag/lines/1' };

  it('says when the connection is gone, and nothing before that', async () => {
    const { queue, readStatus } = mountBanner();
    await expect.poll(readStatus).toBe('');

    queue.isOnline.set(false);

    await expect.poll(readStatus).toContain('You are offline.');
  });

  it('promises that changes are sent later', async () => {
    const { queue, readStatus } = mountBanner();

    queue.isOnline.set(false);
    queue.waiting.set([change]);
    await expect.poll(readStatus).toContain('Your last change is sent');

    queue.waiting.set([change, { ...change, path: 'bag/lines/2' }]);
    await expect.poll(readStatus).toContain('Your last 2 changes are sent');
  });

  it('admits that a change was refused, until somebody has seen it', async () => {
    const { queue, readStatus } = mountBanner();
    queue.refused.set([change]);
    await expect.poll(readStatus).toContain("couldn't be saved");

    await userEvent.click(screen.getByRole('button', { name: 'Got it' }));

    await expect.poll(readStatus).toBe('');
  });

  function mountBanner() {
    TestBed.configureTestingModule({
      providers: [
        OfflineQueueFake,
        { provide: OfflineQueue, useExisting: OfflineQueueFake },
      ],
    });
    TestBed.createComponent(OfflineBanner);
    return {
      queue: TestBed.inject(OfflineQueueFake),
      readStatus: () =>
        screen.getByRole('status').textContent?.replace(/\s+/g, ' ').trim(),
    };
  }
});

@Service({ autoProvided: false })
class OfflineQueueFake extends OfflineQueue {
  readonly isOnline = signal(true);
  readonly waiting = signal<readonly OfflineWrite[]>([]);
  readonly refused = signal<readonly OfflineWrite[]>([]);

  send(): Promise<never> {
    throw new Error('The banner only looks');
  }

  dismissRefused(): void {
    this.refused.set([]);
  }
}

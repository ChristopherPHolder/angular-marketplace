import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ApiError } from '@marketplace/core/api/util';
import { OfflineQueue, OfflineWrite } from '@marketplace/core/offline/util';
import { Subject, firstValueFrom } from 'rxjs';
import { provideOffline } from './provide-offline';
import { RetryingQueue } from './retrying-queue';

describe(RetryingQueue, () => {
  const two: OfflineWrite = quantity('bag/lines/1', 2);
  const other: OfflineWrite = quantity('bag/lines/2', 1);

  it('sends right away when it can', async () => {
    const { queue, api } = createQueue();

    await expect(queue.send(two)).resolves.toBe('sent');

    expect(api.writes).toMatchObject([two]);
    expect(queue.waiting()).toEqual([]);
  });

  it('keeps changes without a connection, and sends them in order after', async () => {
    const { queue, api, loseConnection, findConnection } = createQueue();
    loseConnection();

    await expect(queue.send(two)).resolves.toBe('waiting');
    await queue.send(other);
    expect(api.writes).toEqual([]);

    findConnection();
    await expect.poll(() => queue.waiting()).toEqual([]);
    expect(api.writes).toMatchObject([two, other]);
  });

  it('tries again by itself when only the backend was gone', async () => {
    const { queue, api } = createQueueWithFakeTime();
    api.fail('PUT', 'bag/lines/1', 503);
    await expect(queue.send(two)).resolves.toBe('waiting');

    api.onPut('bag/lines/1', null);
    await vi.advanceTimersByTimeAsync(15_010);

    expect(queue.waiting()).toEqual([]);
    expect(api.writes).toHaveLength(2);
  });

  it("doesn't undo a newer change with an older one that got stuck", async () => {
    const { queue, api } = createQueue();
    const stuck = new Subject<never>();
    api.onPut('bag/lines/1', firstValueFrom(stuck));
    const older = queue.send(two);

    api.onPut('bag/lines/1', null);
    await queue.send(quantity('bag/lines/1', 3));
    stuck.error(new ApiError(0, 'No answer'));

    await expect(older).resolves.toBe('sent');
    expect(queue.waiting()).toEqual([]);
  });

  it('never sends a change before an older one that waits', async () => {
    const { queue, api } = createQueue();
    api.fail('PUT', 'bag/lines/1', 503);
    await queue.send(two);

    await expect(queue.send(other)).resolves.toBe('waiting');

    expect(queue.waiting()).toEqual([two, other]);
    expect(api.writes).toMatchObject([two]);
  });

  it('says at once when the backend refuses', async () => {
    const { queue, api } = createQueue();
    api.fail('PUT', 'bag/lines/1', 409, 'Sold out');

    await expect(queue.send(two)).rejects.toThrow('Sold out');
    expect(queue.waiting()).toEqual([]);
  });

  it('remembers what was refused after waiting, and goes on', async () => {
    const { queue, api, loseConnection, findConnection } = createQueue();
    loseConnection();
    await queue.send(two);
    await queue.send(other);
    api.fail('PUT', 'bag/lines/1', 409, 'Sold out');

    findConnection();

    await expect.poll(() => queue.waiting()).toEqual([]);
    expect(queue.refused()).toEqual([two]);
    expect(api.writes).toMatchObject([two, other]);

    queue.dismissRefused();
    expect(queue.refused()).toEqual([]);
  });

  it('asks before somebody closes the page and loses a change', async () => {
    const { queue, tryToClose, loseConnection, findConnection } = createQueue();
    expect(tryToClose()).toBe('closed');

    loseConnection();
    await queue.send(two);
    await expect.poll(tryToClose).toBe('asked');

    findConnection();
    await expect.poll(tryToClose).toBe('closed');
  });

  function quantity(path: string, quantity: number): OfflineWrite {
    return { method: 'PUT', path, body: { quantity } };
  }

  function createQueueWithFakeTime() {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    return createQueue();
  }

  function createQueue() {
    const onLine = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    onTestFinished(() => onLine.mockRestore());
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideOffline()],
    });
    return {
      queue: TestBed.inject(OfflineQueue),
      api: TestBed.inject(ApiClientFake),
      loseConnection: () => {
        onLine.mockReturnValue(false);
        window.dispatchEvent(new Event('offline'));
      },
      findConnection: () => {
        onLine.mockReturnValue(true);
        window.dispatchEvent(new Event('online'));
      },
      tryToClose: () => {
        const closing = new Event('beforeunload', { cancelable: true });
        window.dispatchEvent(closing);
        return closing.defaultPrevented ? 'asked' : 'closed';
      },
    };
  }
});

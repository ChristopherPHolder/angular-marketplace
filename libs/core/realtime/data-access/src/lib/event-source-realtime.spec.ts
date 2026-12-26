import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { signIn, userMother } from '@marketplace/core/session/testing';
import { Realtime } from '@marketplace/core/realtime/util';
import { EventSourceRealtime, OPEN_EVENTS } from './event-source-realtime';
import { provideRealtime } from './provide-realtime';

describe(EventSourceRealtime, () => {
  it('gives each topic its own messages', () => {
    const { listen, getConnection } = createRealtime();
    const offers = listen('offer.accepted');
    const bids = listen('bid.lost');

    getConnection().send('offer.accepted', { id: 7 });

    expect(offers.received).toEqual([{ id: 7 }]);
    expect(bids.received).toEqual([]);
  });

  it('uses one connection for all topics, until the last one leaves', () => {
    const { listen, connections, realtime } = createRealtime();
    const offers = listen('offer.accepted');
    const bids = listen('bid.lost');

    offers.stop();
    expect(connections).toMatchObject([{ isOpen: true }]);

    bids.stop();
    expect(connections).toMatchObject([{ isOpen: false }]);
    expect(realtime.status()).toBe('off');
  });

  it('comes back by itself, with the same topics', async () => {
    const { listen, connections, getConnection, realtime } = createRealtime();
    const offers = listen('offer.accepted');
    getConnection().accept();
    expect(realtime.status()).toBe('connected');

    getConnection().refuse();
    expect(realtime.status()).toBe('connecting');
    await vi.advanceTimersByTimeAsync(1010);
    getConnection().send('offer.accepted', { id: 7 });

    expect(connections).toHaveLength(2);
    expect(offers.received).toEqual([{ id: 7 }]);
  });

  it('stops trying when nobody listens anymore', async () => {
    const { listen, connections, getConnection } = createRealtime();
    const offers = listen('offer.accepted');
    getConnection().refuse();

    offers.stop();
    await vi.advanceTimersByTimeAsync(120_000);

    expect(connections).toHaveLength(1);
  });

  it('survives a message it cannot read', () => {
    const { listen, getConnection } = createRealtime();
    const offers = listen('offer.accepted');

    getConnection().sendText('offer.accepted', '{broken');
    getConnection().send('offer.accepted', { id: 7 });

    expect(offers.received).toEqual([{ id: 7 }]);
  });

  it('connects again when somebody else signs in', async () => {
    const { listen, connections } = createRealtime();
    listen('offer.accepted');

    signIn(userMother.seller());
    await vi.advanceTimersByTimeAsync(10);

    expect(connections).toMatchObject([{ isOpen: false }, { isOpen: true }]);
  });

  it('keeps no connection for a page somebody left, until they come back', () => {
    const { listen, connections, getConnection } = createRealtime();
    const offers = listen('offer.accepted');

    window.dispatchEvent(new Event('pagehide'));
    expect(connections).toMatchObject([{ isOpen: false }]);

    window.dispatchEvent(new Event('pageshow'));
    getConnection().send('offer.accepted', { id: 7 });
    expect(connections).toMatchObject([{ isOpen: false }, { isOpen: true }]);
    expect(offers.received).toEqual([{ id: 7 }]);
  });

  it('opens nothing on the server', () => {
    const open = vi.fn<(url: string) => void>();
    vi.stubGlobal('EventSource', open);
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    TestBed.configureTestingModule({
      providers: [
        provideRealtime(),
        { provide: PLATFORM_ID, useValue: 'server' },
      ],
    });
    const realtime = TestBed.inject(Realtime);

    const subscription = realtime.on('offer.accepted').subscribe();
    onTestFinished(() => subscription.unsubscribe());

    expect(open).not.toHaveBeenCalled();
    expect(realtime.status()).toBe('off');
  });

  function createRealtime() {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const connections: Connection[] = [];
    TestBed.configureTestingModule({
      providers: [
        provideRealtime(),
        {
          provide: OPEN_EVENTS,
          useValue: () => {
            const connection = new Connection();
            connections.push(connection);
            return connection;
          },
        },
      ],
    });
    const realtime = TestBed.inject(Realtime);
    return {
      realtime,
      connections,
      getConnection: () => connections[connections.length - 1],
      listen: (topic: string) => {
        const received: unknown[] = [];
        const subscription = realtime
          .on(topic)
          .subscribe((message) => received.push(message));
        return { received, stop: () => subscription.unsubscribe() };
      },
    };
  }

  /** What jsdom doesn't have: the browser's side of an `EventSource`. */
  class Connection extends EventTarget {
    readonly CLOSED = 2;
    readyState = 0;
    onopen: (() => void) | undefined;
    onerror: (() => void) | undefined;

    get isOpen() {
      return this.readyState !== this.CLOSED;
    }

    accept() {
      this.readyState = 1;
      this.onopen?.();
    }

    refuse() {
      this.readyState = this.CLOSED;
      this.onerror?.();
    }

    close() {
      this.readyState = this.CLOSED;
    }

    send(topic: string, message: unknown) {
      this.sendText(topic, JSON.stringify(message));
    }

    sendText(topic: string, data: string) {
      this.dispatchEvent(new MessageEvent(topic, { data }));
    }
  }
});

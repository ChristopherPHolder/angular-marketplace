import { PLATFORM_ID, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageAddress } from './page-address';
import { pageKey, pageList } from './page-key';
import { PageState } from './page-state';

const QUANTITY = pageKey<number>('quantity');
const SEATS = pageKey<readonly string[]>('seats');
const SIZE = pageKey<string>('size', {
  address: {
    write: (size) => ({ size }),
    read: ({ size }) => (/^\d+$/.test(size) ? size : undefined),
  },
});
const COSTS = pageList<{ readonly amount: number }>('costs');

describe(PageState, () => {
  afterEach(() => vi.useRealTimers());

  it('tells everybody what one widget set', () => {
    const page = createPage();
    const [one, other] = [page.value(QUANTITY), page.value(QUANTITY)];

    one.set(2);
    other.update((quantity = 0) => quantity + 1);

    expect(one()).toBe(3);
  });

  it('starts with nothing for another listing, and remembers the first', () => {
    const page = createPage('listing 1');
    page.set(QUANTITY, 2);

    page.isAbout(() => 'listing 2');
    expect(page.get(QUANTITY)).toBeUndefined();

    page.isAbout(() => 'listing 1');
    expect(page.get(QUANTITY)).toBe(2);
  });

  it('keeps in the address what a link should bring back', () => {
    const page = createPage();
    const address = TestBed.inject(PageAddress);

    page.set(SIZE, '42');
    expect(address.params()).toEqual({ size: '42' });

    page.set(SIZE, undefined);
    expect(address.params()).toEqual({});
  });

  it("doesn't believe everything that is in an address", () => {
    const page = createPage();

    TestBed.inject(PageAddress).change({ size: 'huge' });

    expect(page.get(SIZE)).toBeUndefined();
  });

  it('holds something until its time is up, and says so', () => {
    vi.useFakeTimers({ now: new Date('2026-05-04T10:00:00Z') });
    const seats = createPage().value(SEATS);
    seats.set(['F12'], { until: '2026-05-04T10:10:00Z' });
    expect(seats.until()).toBe('2026-05-04T10:10:00Z');

    vi.advanceTimersByTime(10 * 60_000);
    expect(seats()).toBeUndefined();
    expect(seats.ranOut()).toBe(true);

    seats.set(['F13']);
    expect(seats.ranOut()).toBe(false);
  });

  it("doesn't end a hold that was changed for something else", () => {
    vi.useFakeTimers({ now: new Date('2026-05-04T10:00:00Z') });
    const seats = createPage().value(SEATS);
    seats.set(['F12'], { until: '2026-05-04T10:10:00Z' });
    seats.set(['F13']);

    vi.advanceTimersByTime(20 * 60_000);

    expect(seats()).toEqual(['F13']);
  });

  it('collects what several widgets add, each key once', () => {
    const page = createPage();
    const costs = page.list(COSTS);
    page.contribute(COSTS, 'engraving', () => ({ amount: 5 }));
    page.contribute(COSTS, 'gift wrap', () => undefined);
    const takeAway = page.contribute(COSTS, 'engraving', () => ({ amount: 7 }));

    expect(costs()).toEqual([{ key: 'engraving', amount: 7 }]);

    takeAway();
    expect(costs()).toEqual([{ key: 'engraving', amount: 5 }]);
  });

  it('starts in the browser with what the server drew', () => {
    const sent = renderOnServer();
    const page = createPage('listing 1', sent);
    const costs = page.list(COSTS);

    expect(page.get(QUANTITY)).toBe(2);
    expect(costs()).toEqual([{ key: 'engraving', amount: 5 }]);

    // Its widget is hydrated now, and somebody took the engraving away.
    page.contribute(COSTS, 'engraving', () => undefined);
    expect(costs()).toEqual([]);
  });

  function renderOnServer(): Record<string, unknown> {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const page = TestBed.inject(PageState);
    page.isAbout(() => 'listing 1');
    page.set(QUANTITY, 2);
    page.contribute(COSTS, 'engraving', () => ({ amount: 5 }));
    const sent = JSON.parse(TestBed.inject(TransferState).toJson());
    TestBed.resetTestingModule();
    return sent;
  }

  function createPage(about = '', sent: Record<string, unknown> = {}) {
    const transfer = new TransferState();
    Object.assign(transfer, { store: sent });
    TestBed.configureTestingModule({
      providers: [{ provide: TransferState, useValue: transfer }],
    });
    const page = TestBed.inject(PageState);
    page.isAbout(() => about);
    return page;
  }
});

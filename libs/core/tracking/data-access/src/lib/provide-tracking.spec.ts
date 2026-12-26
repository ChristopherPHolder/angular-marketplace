import { DOCUMENT } from '@angular/common';
import { Component, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ConsentFake,
  provideConsentFake,
} from '@marketplace/core/consent/testing';
import { Purpose } from '@marketplace/core/consent/util';
import { Tracker } from '@marketplace/core/tracking/util';
import { provideTracking } from './provide-tracking';

describe(provideTracking, () => {
  it('sends what happened together, after a moment', async () => {
    const { tracker, getSent } = setUpTracking(['measuring']);

    tracker.track({ type: 'click', target: 'bag.add' });
    tracker.track({ type: 'widget-view', widget: 'listing/details/gallery' });
    expect(getSent()).toEqual([]);
    await vi.advanceTimersByTimeAsync(5010);

    expect(getSent()).toEqual([
      [
        { type: 'click', target: 'bag.add' },
        { type: 'widget-view', widget: 'listing/details/gallery' },
      ],
    ]);
  });

  it('sends the rest when somebody leaves', () => {
    const { tracker, getSent, leave } = setUpTracking(['measuring']);
    tracker.track({ type: 'click', target: 'bag.add' });

    leave();

    expect(getSent()).toEqual([[{ type: 'click', target: 'bag.add' }]]);
  });

  it('tracks a page once, without what was searched for', async () => {
    const { getSent, leave } = setUpTracking(['measuring']);
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/homes/search?q=garden');
    await harness.navigateByUrl('/homes/search?q=balcony');
    leave();

    expect(getSent()).toEqual([[{ type: 'page-view', path: '/homes/search' }]]);
  });

  it('counts nothing of somebody who didn’t agree', () => {
    const { tracker, getSent, leave } = setUpTracking([]);

    tracker.track({ type: 'click', target: 'bag.add' });
    leave();

    expect(getSent()).toEqual([]);
  });

  it('waits for the answer, and then sends the page somebody came to as well', async () => {
    const { tracker, getSent, leave } = setUpTracking();
    tracker.track({ type: 'page-view', path: '/sneakers' });
    await vi.advanceTimersByTimeAsync(5010);
    expect(getSent()).toEqual([]);

    TestBed.inject(ConsentFake).choose(['measuring']);
    leave();

    expect(getSent()).toEqual([[{ type: 'page-view', path: '/sneakers' }]]);
  });

  it('forgets what it kept when the answer is no', () => {
    const { tracker, getSent, leave } = setUpTracking();
    tracker.track({ type: 'page-view', path: '/sneakers' });

    TestBed.inject(ConsentFake).choose([]);
    leave();
    TestBed.inject(ConsentFake).choose(['measuring']);
    leave();

    expect(getSent()).toEqual([]);
  });

  it('tracks nothing on the server', () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    const { tracker, getSent, leave } = setUpTracking(['measuring']);

    tracker.track({ type: 'click', target: 'bag.add' });
    leave();

    expect(getSent()).toEqual([]);
  });

  function setUpTracking(allowed?: readonly Purpose[]) {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const { navigator } = window;
    const sent: unknown[] = [];
    const sendBeacon = (url: string, body: string) => {
      const { from, events } = JSON.parse(body);
      expect(url).toBe('/api/markets/sneakers/tracking');
      expect(from).toBe('direct');
      sent.push(events);
    };
    const replaced = Object.assign(Object.create(navigator), {
      sendBeacon,
    });
    vi.stubGlobal('navigator', replaced);
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });

    TestBed.configureTestingModule({
      providers: [
        provideTracking(),
        provideMarket({ market: 'sneakers' }),
        provideConsentFake(allowed),
        provideRouter([{ path: '**', component: Page }]),
      ],
    });
    const document = TestBed.inject(DOCUMENT);
    return {
      tracker: TestBed.inject(Tracker),
      getSent: () => sent,
      leave: () => {
        const visibility = vi
          .spyOn(document, 'visibilityState', 'get')
          .mockReturnValue('hidden');
        document.dispatchEvent(new Event('visibilitychange'));
        visibility.mockRestore();
      },
    };
  }

  @Component({ template: '' })
  class Page {}
});

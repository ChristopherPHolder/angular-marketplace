import { DOCUMENT } from '@angular/common';
import { Component, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Tracker } from '@marketplace/core/tracking/util';
import { provideTracking } from './provide-tracking';

describe(provideTracking, () => {
  it('sends what happened together, after a moment', async () => {
    const { tracker, getSent } = setUpTracking();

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
    const { tracker, getSent, leave } = setUpTracking();
    tracker.track({ type: 'click', target: 'bag.add' });

    leave();

    expect(getSent()).toEqual([[{ type: 'click', target: 'bag.add' }]]);
  });

  it('tracks a page once, without what was searched for', async () => {
    const { getSent, leave } = setUpTracking();
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/homes/search?q=garden');
    await harness.navigateByUrl('/homes/search?q=balcony');
    leave();

    expect(getSent()).toEqual([[{ type: 'page-view', path: '/homes/search' }]]);
  });

  it('respects a browser that asks for privacy', () => {
    const { tracker, getSent, leave } = setUpTracking({
      globalPrivacyControl: true,
    });

    tracker.track({ type: 'click', target: 'bag.add' });
    leave();

    expect(getSent()).toEqual([]);
  });

  it('tracks nothing on the server', () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    const { tracker, getSent, leave } = setUpTracking();

    tracker.track({ type: 'click', target: 'bag.add' });
    leave();

    expect(getSent()).toEqual([]);
  });

  function setUpTracking(preferences: object = {}) {
    vi.useFakeTimers();
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const { navigator } = window;
    const sent: unknown[] = [];
    const sendBeacon = (_url: string, body: string) =>
      sent.push(JSON.parse(body));
    const replaced = Object.assign(Object.create(navigator), {
      ...preferences,
      sendBeacon,
    });
    vi.stubGlobal('navigator', replaced);
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });

    TestBed.configureTestingModule({
      providers: [
        provideTracking(),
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

import { TestBed } from '@angular/core/testing';
import { Tracker } from '@marketplace/core/tracking/util';
import { TrackerFake, provideTrackerFake } from './tracker-fake';

describe(TrackerFake, () => {
  it('shows what the code under test tracked, in order', () => {
    TestBed.configureTestingModule({ providers: [provideTrackerFake()] });
    const tracker = TestBed.inject(Tracker);

    tracker.track({ type: 'page-view', path: '/homes' });
    tracker.track({ type: 'click', target: 'bag.add' });

    expect(TestBed.inject(TrackerFake).events()).toEqual([
      { type: 'page-view', path: '/homes' },
      { type: 'click', target: 'bag.add' },
    ]);
  });
});

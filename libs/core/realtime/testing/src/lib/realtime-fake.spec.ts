import { TestBed } from '@angular/core/testing';
import { Realtime } from '@marketplace/core/realtime/util';
import { RealtimeFake, provideRealtimeFake } from './realtime-fake';

describe(RealtimeFake, () => {
  it('delivers what the test sends to who listens', () => {
    const { realtime, fake } = createRealtime();
    const received: unknown[] = [];
    realtime.on('offer.accepted').subscribe((offer) => received.push(offer));

    fake.emit('offer.accepted', { id: 7 });

    expect(received).toEqual([{ id: 7 }]);
  });

  it('notices when the code under test stops listening', () => {
    const { realtime, fake } = createRealtime();
    const subscription = realtime.on('offer.accepted').subscribe();
    expect(fake.isHeard('offer.accepted')).toBe(true);

    subscription.unsubscribe();

    expect(fake.isHeard('offer.accepted')).toBe(false);
  });

  it('says so when nobody listens to a topic', () => {
    const { realtime, fake } = createRealtime();
    realtime.on('offer.accepted').subscribe();

    expect(() => fake.emit('offer.acepted', {})).toThrow(
      'Nobody listens to "offer.acepted", only to: offer.accepted',
    );
  });

  function createRealtime() {
    TestBed.configureTestingModule({ providers: [provideRealtimeFake()] });
    return {
      realtime: TestBed.inject(Realtime),
      fake: TestBed.inject(RealtimeFake),
    };
  }
});

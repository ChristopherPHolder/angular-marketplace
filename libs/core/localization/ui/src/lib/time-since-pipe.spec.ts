import { TestBed } from '@angular/core/testing';
import { TimeSincePipe } from './time-since-pipe';

const DAY = 86_400_000;

describe(TimeSincePipe, () => {
  it('says how long in the largest unit that fits', () => {
    const since = setup();

    expect(since(new Date(Date.now() - 15 * DAY))).toBe('2 weeks');
    expect(since(new Date(Date.now() - 800 * DAY))).toBe('2 years');
  });

  it('never says less than a day', () => {
    const since = setup();

    expect(since(new Date(Date.now() - 5000))).toBe('1 day');
    expect(since(undefined)).toBe('');
  });
});

function setup() {
  const pipe = TestBed.configureTestingModule({
    providers: [TimeSincePipe],
  }).inject(TimeSincePipe);
  return (moment: Date | undefined) => pipe.transform(moment);
}

import { fakeIntersectionObserver, fakeMediaQueries } from './browser';
import { fixedClock } from './clock';
import { controlledPromise } from './controlled-promise';
import { pickFrom, seededRandom } from './random';

describe(controlledPromise, () => {
  it('waits for the test', async () => {
    const answer = controlledPromise<string>();
    const settled = vi.fn();
    void answer.promise.then(settled);

    await Promise.resolve();
    expect(settled).not.toHaveBeenCalled();

    answer.resolve('done');
    await expect(answer.promise).resolves.toBe('done');
  });
});

describe(seededRandom, () => {
  it('repeats itself for the same seed only', () => {
    const [one, same, other] = [
      seededRandom(7),
      seededRandom(7),
      seededRandom(8),
    ];
    const first = [one(), one(), one()];

    expect([same(), same(), same()]).toEqual(first);
    expect([other(), other(), other()]).not.toEqual(first);
  });

  it('picks every item sooner or later', () => {
    const random = seededRandom();
    const picked = Array.from({ length: 50 }, () =>
      pickFrom(['a', 'b', 'c'], random),
    );

    expect(new Set(picked)).toEqual(new Set(['a', 'b', 'c']));
  });
});

describe(fixedClock, () => {
  it('moves only when told to', () => {
    const clock = fixedClock('2026-03-09T12:00:00Z');
    clock.now().setFullYear(1999);

    clock.advance({ days: 1, minutes: 30 });

    expect(clock.now()).toEqual(new Date('2026-03-10T12:30:00Z'));
  });
});

describe(fakeIntersectionObserver, () => {
  it('reports what the test scrolls to, until it is restored', () => {
    const browser = fakeIntersectionObserver();
    const seen = vi.fn();
    const element = document.createElement('div');
    new IntersectionObserver(([entry]) => seen(entry.isIntersecting)).observe(
      element,
    );

    browser.scrollTo(element);
    browser.scrollAway(element);

    expect(seen.mock.calls).toEqual([[true], [false]]);
    browser.restore();
    expect('IntersectionObserver' in globalThis).toBe(false);
  });
});

describe(fakeMediaQueries, () => {
  it('says yes to the given queries only', () => {
    onTestFinished(fakeMediaQueries('(hover: none)'));

    expect(matchMedia('(hover: none)').matches).toBe(true);
    expect(matchMedia('(hover: hover)').matches).toBe(false);
  });
});

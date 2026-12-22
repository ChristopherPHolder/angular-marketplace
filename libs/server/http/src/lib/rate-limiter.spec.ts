// @vitest-environment node
import { RateLimiter } from './rate-limiter';

describe(RateLimiter, () => {
  it('blocks one key after too many, until the period is over', () => {
    let now = 0;
    const limiter = new RateLimiter(2, 1000, () => now);

    limiter.count('ada');
    expect(limiter.isBlocked('ada')).toBe(false);
    limiter.count('ada');

    expect(limiter.isBlocked('ada')).toBe(true);
    expect(limiter.isBlocked('ben')).toBe(false);
    now = 1000;
    expect(limiter.isBlocked('ada')).toBe(false);
  });
});

import { withTimeout } from './with-timeout';

describe(withTimeout, () => {
  it('passes on an answer that is in time', async () => {
    expect(await withTimeout(async () => 'Comet', 50, 'listing')).toBe('Comet');
  });

  it('gives up on a slow source, and tells it to stop', async () => {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    let signal: AbortSignal | undefined;
    const answer = withTimeout(
      (given) => {
        signal = given;
        return new Promise(() => undefined);
      },
      2000,
      'listing from dealer-feed',
    );
    const outcome = expect(answer).rejects.toThrow(
      'No listing from dealer-feed within 2000 ms',
    );

    await vi.advanceTimersByTimeAsync(2000);

    await outcome;
    expect(signal?.aborted).toBe(true);
  });
});

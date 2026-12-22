/** Counts what goes wrong per key, such as an email address, within a period. */
export class RateLimiter {
  private readonly counts = new Map<string, { count: number; until: number }>();

  constructor(
    private readonly max: number,
    private readonly period: number,
    private readonly now: () => number = Date.now,
  ) {}

  isBlocked(key: string): boolean {
    return (this.current(key)?.count ?? 0) >= this.max;
  }

  count(key: string): void {
    this.forgetOld();
    const { count = 0, until = this.now() + this.period } =
      this.current(key) ?? {};
    this.counts.set(key, { count: count + 1, until });
  }

  clear(key: string): void {
    this.counts.delete(key);
  }

  private current(key: string) {
    const found = this.counts.get(key);
    return found && found.until > this.now() ? found : undefined;
  }

  private forgetOld(): void {
    for (const [key, { until }] of this.counts) {
      if (until <= this.now()) this.counts.delete(key);
    }
  }
}

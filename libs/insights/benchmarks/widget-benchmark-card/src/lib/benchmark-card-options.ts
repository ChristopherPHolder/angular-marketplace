/** What a market can choose about this widget. */
export interface BenchmarkCardOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const BENCHMARK_CARD_DEFAULTS: BenchmarkCardOptions = {
  title: 'Your prices, when 100 is usual',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readBenchmarkCardOptions(
  options: Partial<BenchmarkCardOptions> = {},
): BenchmarkCardOptions {
  return { ...BENCHMARK_CARD_DEFAULTS, ...options };
}

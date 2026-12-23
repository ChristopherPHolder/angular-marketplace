/** What a market can choose about this widget. */
export interface BenchmarkOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BENCHMARK_DEFAULTS: BenchmarkOptions = {
  title: 'Against the others',
  attribute: 'benchmark',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBenchmarkOptions(
  options: Partial<BenchmarkOptions> = {},
): BenchmarkOptions {
  return { ...BENCHMARK_DEFAULTS, ...options };
}

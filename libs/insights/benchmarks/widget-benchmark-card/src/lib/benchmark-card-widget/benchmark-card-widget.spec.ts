import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BenchmarksSeed,
  provideBenchmarksFakes,
} from '@marketplace/insights/benchmarks/testing';
import { BenchmarkCardWidget } from '../benchmark-card-widget/benchmark-card-widget';

describe(BenchmarkCardWidget, () => {
  it('says how much it changed', async () => {
    mountBenchmarkCard();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountBenchmarkCard();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountBenchmarkCard({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BenchmarksSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBenchmarksFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/price-index',
      createMetricReport({
        metric: 'price-index',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(BenchmarkCardWidget);
  }
});

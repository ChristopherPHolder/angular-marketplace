import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  SearchQualitySeed,
  provideSearchQualityFakes,
} from '@marketplace/analytics/search-quality/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ZeroResultRateWidget } from '../zero-result-rate-widget/zero-result-rate-widget';

describe(ZeroResultRateWidget, () => {
  it('says how much it changed', async () => {
    mountZeroResultRate();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountZeroResultRate();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountZeroResultRate({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SearchQualitySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSearchQualityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/empty-searches',
      createMetricReport({
        metric: 'empty-searches',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(ZeroResultRateWidget);
  }
});

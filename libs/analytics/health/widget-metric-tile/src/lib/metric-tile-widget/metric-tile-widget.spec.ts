import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  HealthSeed,
  provideHealthFakes,
} from '@marketplace/analytics/health/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { MetricTileWidget } from '../metric-tile-widget/metric-tile-widget';

describe(MetricTileWidget, () => {
  it('says how much it changed', async () => {
    mountMetricTile();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountMetricTile();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountMetricTile({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HealthSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHealthFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/visitors',
      createMetricReport({
        metric: 'visitors',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(MetricTileWidget);
  }
});

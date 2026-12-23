import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  SupplySeed,
  provideSupplyFakes,
} from '@marketplace/analytics/supply/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SupplyGaugeWidget } from '../supply-gauge-widget/supply-gauge-widget';

describe(SupplyGaugeWidget, () => {
  it('says how much it changed', async () => {
    mountSupplyGauge();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSupplyGauge();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountSupplyGauge({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SupplySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplyFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/new-listings',
      createMetricReport({
        metric: 'new-listings',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(SupplyGaugeWidget);
  }
});

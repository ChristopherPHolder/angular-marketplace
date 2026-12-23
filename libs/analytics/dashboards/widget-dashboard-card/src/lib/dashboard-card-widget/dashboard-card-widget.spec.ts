import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  DashboardsSeed,
  provideDashboardsFakes,
} from '@marketplace/analytics/dashboards/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { DashboardCardWidget } from '../dashboard-card-widget/dashboard-card-widget';

describe(DashboardCardWidget, () => {
  it('says how much it changed', async () => {
    mountDashboardCard();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountDashboardCard();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountDashboardCard({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: DashboardsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDashboardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/revenue',
      createMetricReport({
        metric: 'revenue',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(DashboardCardWidget);
  }
});

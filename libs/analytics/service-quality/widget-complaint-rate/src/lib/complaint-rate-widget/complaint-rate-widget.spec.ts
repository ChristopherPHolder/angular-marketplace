import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ServiceQualitySeed,
  provideServiceQualityFakes,
} from '@marketplace/analytics/service-quality/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { createMetricReport } from '@marketplace/core/reporting/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ComplaintRateWidget } from '../complaint-rate-widget/complaint-rate-widget';

describe(ComplaintRateWidget, () => {
  it('says how much it changed', async () => {
    mountComplaintRate();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountComplaintRate();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountComplaintRate({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ServiceQualitySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideServiceQualityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'reports/claims',
      createMetricReport({
        metric: 'claims',
        value: 42,
        before: 21,
        days: [20, 22],
      }),
    );
    TestBed.createComponent(ComplaintRateWidget);
  }
});

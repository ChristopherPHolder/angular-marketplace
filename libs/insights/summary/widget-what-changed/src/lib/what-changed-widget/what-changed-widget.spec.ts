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
  SummarySeed,
  provideSummaryFakes,
} from '@marketplace/insights/summary/testing';
import { WhatChangedWidget } from '../what-changed-widget/what-changed-widget';

describe(WhatChangedWidget, () => {
  it('says how much it changed', async () => {
    mountWhatChanged();

    expect(await screen.findByText(/100\s?%/)).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountWhatChanged();

    expect((await screen.findAllByText(/42/)).length).toBeGreaterThan(0);
  });

  function mountWhatChanged({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SummarySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSummaryFakes(seed),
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
    TestBed.createComponent(WhatChangedWidget);
  }
});

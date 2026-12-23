import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ReportsSeed,
  provideReportsFakes,
} from '@marketplace/advertising/reports/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { AdPerformanceWidget } from '../ad-performance-widget/ad-performance-widget';

describe(AdPerformanceWidget, () => {
  it('counts what there is', async () => {
    mountAdPerformance();
    const label = await screen.findByText('Times seen');

    await expect
      .poll(() => label.closest('ds-stat')?.textContent)
      .toContain('300');
  });

  function mountAdPerformance({
    seed = {
      campaigns: campaignMother.list(2, {
        impressions: 150,
        clicks: 12,
        sales: 1,
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ReportsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReportsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(AdPerformanceWidget);
  }
});

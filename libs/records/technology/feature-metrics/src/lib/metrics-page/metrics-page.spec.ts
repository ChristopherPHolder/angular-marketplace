import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  metricMother,
  provideMetricRepositoryFake,
  MetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { MetricsPage } from './metrics-page';

describe(MetricsPage, () => {
  it('shows what there is', async () => {
    const one = metricMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMetricRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(MetricRepositoryFake).setMetrics([one]);
    TestBed.createComponent(MetricsPage);

    expect(
      (await screen.findAllByText(metricTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});

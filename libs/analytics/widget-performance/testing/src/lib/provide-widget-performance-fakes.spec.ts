import { TestBed } from '@angular/core/testing';
import { WidgetPerformanceStore } from '@marketplace/analytics/widget-performance/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { provideWidgetPerformanceFakes } from './provide-widget-performance-fakes';

describe(provideWidgetPerformanceFakes, () => {
  it('starts with a few numbers', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetPerformanceFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(WidgetPerformanceStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideWidgetPerformanceFakes({
          metrics: [metricMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(MetricRepositoryFake).getMetrics()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideWidgetPerformanceFakes()],
    });
    TestBed.inject(MetricRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MetricRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

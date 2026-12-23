import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { AlertsOnDataStore } from '@marketplace/reporting/alerts-on-data/data-access';
import { provideAlertsOnDataFakes } from './provide-alerts-on-data-fakes';

describe(provideAlertsOnDataFakes, () => {
  it('starts with a few numbers', async () => {
    TestBed.configureTestingModule({
      providers: [provideAlertsOnDataFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AlertsOnDataStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAlertsOnDataFakes({
          metrics: [metricMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(MetricRepositoryFake).getMetrics()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAlertsOnDataFakes()] });
    TestBed.inject(MetricRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MetricRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

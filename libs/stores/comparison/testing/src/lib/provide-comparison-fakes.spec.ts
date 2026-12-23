import { TestBed } from '@angular/core/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { ComparisonStore } from '@marketplace/stores/comparison/data-access';
import { provideComparisonFakes } from './provide-comparison-fakes';

describe(provideComparisonFakes, () => {
  it('starts with a few numbers', async () => {
    TestBed.configureTestingModule({ providers: [provideComparisonFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ComparisonStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideComparisonFakes({
          metrics: [metricMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(MetricRepositoryFake).getMetrics()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideComparisonFakes()] });
    TestBed.inject(MetricRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MetricRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { CostsStore } from '@marketplace/fleet/costs/data-access';
import { provideCostsFakes } from './provide-costs-fakes';

describe(provideCostsFakes, () => {
  it('starts with a few numbers', async () => {
    TestBed.configureTestingModule({ providers: [provideCostsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CostsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCostsFakes({ metrics: [metricMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(MetricRepositoryFake).getMetrics()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCostsFakes()] });
    TestBed.inject(MetricRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MetricRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

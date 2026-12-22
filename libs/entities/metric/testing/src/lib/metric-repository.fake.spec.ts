import { TestBed } from '@angular/core/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import { readMetric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  provideMetricRepositoryFake,
} from './metric-repository.fake';
import { metricMother } from './metric.mother';

describe(MetricRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createMetricRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createMetricRepositoryFake();

    const created = await repository.create(metricMother.build());

    expect(fake.getMetrics()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('fails on request', async () => {
    const { repository, fake } = createMetricRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createMetricRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('metricMother', () => {
  it('makes complete ones that all differ', () => {
    const all = metricMother.list(12);

    expect(all.map(readMetric)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createMetricRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideMetricRepositoryFake()],
  });
  const fake = TestBed.inject(MetricRepositoryFake);
  fake.setMetrics(metricMother.list(5));
  return { fake, repository: TestBed.inject(MetricRepository) };
}

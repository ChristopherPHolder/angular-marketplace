import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { HealthStore } from './health-store';

describe(HealthStore, () => {
  it('lists again after something was removed', async () => {
    const { store, metricFake } = createStore();
    metricFake.setMetrics(metricMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, metricFake } = createStore();
    metricFake.setMetrics(metricMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('asks for a number in the days somebody chose', async () => {
    const { store, api } = createStore();
    const range = { from: '2026-03-01', to: '2026-03-02' };
    api.onGet('reports/visitors', {
      metric: 'visitors',
      range,
      value: 9,
      before: 4,
      days: [4, 5],
    });

    const report = TestBed.runInInjectionContext(() =>
      store.report('visitors', () => range),
    );

    await expect.poll(() => report.value()?.value).toBe(9);
    expect(api.reads).toMatchObject([
      { path: 'reports/visitors', params: range },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMetricRepositoryFake(),
        provideMarketRepositoryFake(),
        provideOrderRepositoryFake(),
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HealthStore),
      api: TestBed.inject(ApiClientFake),
      metricFake: TestBed.inject(MetricRepositoryFake),
    };
  }
});

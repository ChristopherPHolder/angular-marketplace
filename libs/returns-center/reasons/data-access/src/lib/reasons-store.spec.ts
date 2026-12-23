import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { ReasonsStore } from './reasons-store';

describe(ReasonsStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, metricFake } = createStore();
    metricFake.setMetrics(metricMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.metrics(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.metrics(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMetricRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReasonsStore),
      metricFake: TestBed.inject(MetricRepositoryFake),
    };
  }
});

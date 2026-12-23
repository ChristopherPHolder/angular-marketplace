import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  ComparisonSeed,
  provideComparisonFakes,
} from '@marketplace/stores/comparison/testing';
import { BestStoresWidget } from '../best-stores-widget/best-stores-widget';

const metricsInTest = [
  metricMother.build({ id: 'demo:1', label: 'Eastmere store', value: 42 }),
  metricMother.build({ id: 'demo:2', label: 'Northfield store', value: 31 }),
  metricMother.build({ id: 'demo:3', label: 'Lindenau store', value: 17 }),
];

describe(BestStoresWidget, () => {
  it('starts with the largest', async () => {
    mountBestStores();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Eastmere store');
  });

  it('disappears when there is nothing to show', async () => {
    mountBestStores({ seed: { metrics: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was measured yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestStores({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing was measured yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestStores({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBestStores({
    seed = { metrics: metricsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ComparisonSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideComparisonFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestStoresWidget);
    return repository;
  }
});

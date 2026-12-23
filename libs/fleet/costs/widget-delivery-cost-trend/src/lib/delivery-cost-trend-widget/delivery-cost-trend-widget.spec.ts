import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import { CostsSeed, provideCostsFakes } from '@marketplace/fleet/costs/testing';
import { DeliveryCostTrendWidget } from '../delivery-cost-trend-widget/delivery-cost-trend-widget';

const measured = metricMother.build({
  id: 'demo:1',
  points: [
    { at: '2026-03-01T12:00:00Z', value: 12 },
    { at: '2026-03-02T12:00:00Z', value: 18 },
    { at: '2026-03-03T12:00:00Z', value: 9 },
  ],
});

describe(DeliveryCostTrendWidget, () => {
  it('says which was the highest', async () => {
    mountDeliveryCostTrend();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Mar 2');
  });

  it('has every number in its table', async () => {
    mountDeliveryCostTrend();
    const table = within(await screen.findByRole('table', { name: 'Cost' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountDeliveryCostTrend({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was measured yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeliveryCostTrend({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing was measured yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeliveryCostTrend({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDeliveryCostTrend({
    seed = { metrics: [measured] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CostsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCostsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeliveryCostTrendWidget);
    return repository;
  }
});

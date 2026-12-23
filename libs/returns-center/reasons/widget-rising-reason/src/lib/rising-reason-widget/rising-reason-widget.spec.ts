import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  ReasonsSeed,
  provideReasonsFakes,
} from '@marketplace/returns-center/reasons/testing';
import { RisingReasonWidget } from '../rising-reason-widget/rising-reason-widget';

const metricsInTest = [
  metricMother.build({ id: 'demo:1', label: 'Week 1', value: 22 }),
  metricMother.build({ id: 'demo:2', label: 'Week 2', value: 31 }),
  metricMother.build({ id: 'demo:3', label: 'Week 3', value: 47 }),
];

describe(RisingReasonWidget, () => {
  it('says which was the highest', async () => {
    mountRisingReason();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Week 3');
  });

  it('has every number in its table', async () => {
    mountRisingReason();
    const table = within(await screen.findByRole('table', { name: 'Returns' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountRisingReason({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No reasons recorded');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRisingReason({ seed: { metrics: [] } });

    const words = await screen.findByText('No reasons recorded');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRisingReason({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRisingReason({
    seed = { metrics: metricsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReasonsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReasonsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RisingReasonWidget);
    return repository;
  }
});

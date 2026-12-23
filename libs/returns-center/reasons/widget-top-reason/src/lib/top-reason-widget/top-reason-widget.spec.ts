import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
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
import { TopReasonWidget } from '../top-reason-widget/top-reason-widget';

const metricsInTest = [
  metricMother.build({ id: 'demo:1', label: 'Too small', value: 140 }),
  metricMother.build({ id: 'demo:2', label: 'Damaged', value: 88 }),
  metricMother.build({ id: 'demo:3', label: 'Changed mind', value: 41 }),
];

describe(TopReasonWidget, () => {
  it('starts with the largest', async () => {
    mountTopReason();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Too small');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopReason({ seed: { metrics: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No reasons recorded');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopReason({ seed: { metrics: [] } });

    const words = await screen.findByText('No reasons recorded');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopReason({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTopReason({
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
    TestBed.createComponent(TopReasonWidget);
    return repository;
  }
});

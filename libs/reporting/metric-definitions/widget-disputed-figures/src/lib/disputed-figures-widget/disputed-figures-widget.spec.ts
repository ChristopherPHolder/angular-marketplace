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
  MetricDefinitionsSeed,
  provideMetricDefinitionsFakes,
} from '@marketplace/reporting/metric-definitions/testing';
import { DisputedFiguresWidget } from '../disputed-figures-widget/disputed-figures-widget';

describe(DisputedFiguresWidget, () => {
  it('shows no more than the market wants', async () => {
    mountDisputedFigures({ options: { count: 2 } });

    await screen.findAllByText(metricMother.list(1)[0].label);
    expect(screen.queryByText(metricMother.list(3)[2].label)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountDisputedFigures({ label: 'In a tab' });

    await screen.findAllByText(metricMother.list(1)[0].label);
    expect(
      screen.queryByRole('heading', { name: 'Disputed figures' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDisputedFigures({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No figure is disputed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDisputedFigures({ seed: { metrics: [] } });

    const words = await screen.findByText('No figure is disputed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDisputedFigures({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDisputedFigures();

    expect(
      (await screen.findAllByText(metricMother.list(1)[0].label)).length,
    ).toBeGreaterThan(0);
  });

  function mountDisputedFigures({
    seed = { metrics: metricMother.list(4, { value: 1, target: 2 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MetricDefinitionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMetricDefinitionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DisputedFiguresWidget);
    return repository;
  }
});

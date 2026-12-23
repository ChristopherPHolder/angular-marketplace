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
  AgentsSeed,
  provideAgentsFakes,
} from '@marketplace/helpdesk/agents/testing';
import { ResolvedTodayWidget } from '../resolved-today-widget/resolved-today-widget';

describe(ResolvedTodayWidget, () => {
  it('names the groups and what they come to', async () => {
    mountResolvedToday();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountResolvedToday({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountResolvedToday({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was measured');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountResolvedToday({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing was measured');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountResolvedToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountResolvedToday({
    seed = { metrics: metricMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AgentsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAgentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ResolvedTodayWidget);
    return repository;
  }
});

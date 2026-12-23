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
  UsageSeed,
  provideUsageFakes,
} from '@marketplace/recurring/usage/testing';
import { UsageSpikesWidget } from '../usage-spikes-widget/usage-spikes-widget';

describe(UsageSpikesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUsageSpikes({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(metricMother.list(4).map((one) => one.label))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUsageSpikes({ label: 'In a tab' });

    await screen.findAllByText(metricMother.list(1)[0].label);
    expect(screen.queryByRole('heading', { name: 'Highest usage' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUsageSpikes({ seed: { metrics: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is measured');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUsageSpikes({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing is measured');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUsageSpikes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUsageSpikes();

    expect(
      (await screen.findAllByText(metricMother.list(1)[0].label)).length,
    ).toBeGreaterThan(0);
  });

  function mountUsageSpikes({
    seed = { metrics: metricMother.list(4, { value: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: UsageSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideUsageFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UsageSpikesWidget);
    return repository;
  }
});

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
  EmissionsSeed,
  provideEmissionsFakes,
} from '@marketplace/sustainability/emissions/testing';
import { LargestSourceWidget } from '../largest-source-widget/largest-source-widget';

describe(LargestSourceWidget, () => {
  it('names the groups and what they come to', async () => {
    mountLargestSource();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountLargestSource({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountLargestSource({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was measured');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLargestSource({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing was measured');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLargestSource({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLargestSource({
    seed = { metrics: metricMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EmissionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEmissionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LargestSourceWidget);
    return repository;
  }
});

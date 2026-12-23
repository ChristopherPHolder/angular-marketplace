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
  SpendAnalysisSeed,
  provideSpendAnalysisFakes,
} from '@marketplace/sourcing/spend-analysis/testing';
import { ClassifiedShareWidget } from '../classified-share-widget/classified-share-widget';

describe(ClassifiedShareWidget, () => {
  it('names the groups and what they come to', async () => {
    mountClassifiedShare();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountClassifiedShare({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountClassifiedShare({
      seed: { metrics: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is classified');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountClassifiedShare({ seed: { metrics: [] } });

    const words = await screen.findByText('Nothing is classified');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountClassifiedShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountClassifiedShare({
    seed = { metrics: metricMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpendAnalysisSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpendAnalysisFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MetricRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ClassifiedShareWidget);
    return repository;
  }
});

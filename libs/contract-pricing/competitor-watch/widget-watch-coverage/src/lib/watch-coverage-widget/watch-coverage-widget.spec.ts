import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CompetitorWatchSeed,
  provideCompetitorWatchFakes,
} from '@marketplace/contract-pricing/competitor-watch/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { WatchCoverageWidget } from '../watch-coverage-widget/watch-coverage-widget';

describe(WatchCoverageWidget, () => {
  it('adds up what counts', async () => {
    mountWatchCoverage();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountWatchCoverage({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is watched');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWatchCoverage({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing is watched');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWatchCoverage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWatchCoverage({
    seed = { listings: listingMother.list(4, { status: 'live' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CompetitorWatchSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCompetitorWatchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WatchCoverageWidget);
    return repository;
  }
});

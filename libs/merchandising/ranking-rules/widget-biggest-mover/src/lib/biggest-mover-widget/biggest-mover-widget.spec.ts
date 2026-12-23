import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  RankingRulesSeed,
  provideRankingRulesFakes,
} from '@marketplace/merchandising/ranking-rules/testing';
import { BiggestMoverWidget } from '../biggest-mover-widget/biggest-mover-widget';

const listing = listingMother.build({ id: 'demo:1', status: 'live' });

describe(BiggestMoverWidget, () => {
  it('leads to all about it', async () => {
    mountBiggestMover();

    const link = await screen.findByRole('link', { name: 'Open the listing' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/listing/details/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountBiggestMover({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing moved yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBiggestMover({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing moved yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBiggestMover({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBiggestMover();

    expect(
      (await screen.findAllByText(listingTitle(listing))).length,
    ).toBeGreaterThan(0);
  });

  function mountBiggestMover({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RankingRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRankingRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BiggestMoverWidget);
    return repository;
  }
});

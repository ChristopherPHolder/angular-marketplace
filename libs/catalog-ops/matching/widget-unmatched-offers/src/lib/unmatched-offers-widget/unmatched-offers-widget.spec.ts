import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MatchingSeed,
  provideMatchingFakes,
} from '@marketplace/catalog-ops/matching/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { UnmatchedOffersWidget } from '../unmatched-offers-widget/unmatched-offers-widget';

describe(UnmatchedOffersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnmatchedOffers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(listingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnmatchedOffers({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Offers without a product' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnmatchedOffers({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every offer is matched');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnmatchedOffers({ seed: { listings: [] } });

    const words = await screen.findByText('Every offer is matched');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnmatchedOffers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnmatchedOffers();

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnmatchedOffers({
    seed = {
      listings: listingMother.list(4, {
        status: 'draft',
        publishedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MatchingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMatchingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnmatchedOffersWidget);
    return repository;
  }
});

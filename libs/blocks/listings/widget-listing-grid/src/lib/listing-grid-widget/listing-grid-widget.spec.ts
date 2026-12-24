import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ListingsSeed,
  provideListingsFakes,
} from '@marketplace/blocks/listings/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { ListingGridWidget } from '../listing-grid-widget/listing-grid-widget';

describe(ListingGridWidget, () => {
  it('leads to each of them', async () => {
    mountListingGrid();

    expect(
      (
        await screen.findAllByRole('link', {
          name: new RegExp(listingMother.list(1)[0].title),
        })
      )[0],
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountListingGrid({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing for sale right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountListingGrid({ seed: { listings: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nothing for sale right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountListingGrid({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['even', 'masonry', 'featured-first', 'small-rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountListingGrid({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountListingGrid({
    seed = {
      listings: listingMother.list(5, {
        status: 'live',
        favorites: 9,
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ListingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideListingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ListingGridWidget);
    return repository;
  }
});

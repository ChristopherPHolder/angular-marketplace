import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  OffersSeed,
  provideOffersFakes,
} from '@marketplace/catalog-ops/offers/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { OutOfStockOffersWidget } from '../out-of-stock-offers-widget/out-of-stock-offers-widget';

describe(OutOfStockOffersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOutOfStockOffers({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOutOfStockOffers({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Sold out' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOutOfStockOffers({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Everything is in stock');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOutOfStockOffers({ seed: { listings: [] } });

    const words = await screen.findByText('Everything is in stock');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOutOfStockOffers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOutOfStockOffers();

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOutOfStockOffers({
    seed = { listings: listingMother.list(4, { status: 'sold', quantity: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: OffersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOffersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OutOfStockOffersWidget);
    return repository;
  }
});

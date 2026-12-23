import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  ListingScreeningSeed,
  provideListingScreeningFakes,
} from '@marketplace/trust-safety/listing-screening/testing';
import { HeldListingsWidget } from '../held-listings-widget/held-listings-widget';

describe(HeldListingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountHeldListings({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(listingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountHeldListings({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Held listings' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountHeldListings({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No listing is held');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHeldListings({ seed: { listings: [] } });

    const words = await screen.findByText('No listing is held');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHeldListings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountHeldListings();

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountHeldListings({
    seed = { listings: listingMother.list(4, { status: 'review' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ListingScreeningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideListingScreeningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(HeldListingsWidget);
    return repository;
  }
});

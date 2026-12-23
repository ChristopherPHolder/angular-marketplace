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
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/product/places/testing';
import { WhatIsNearbyWidget } from '../what-is-nearby-widget/what-is-nearby-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    nearby: [
      'Supermarket | 0.3 | Open till ten',
      'Bus stop | 0.1 | Every fifteen minutes',
      'Park | 0.8 | With a playground',
    ],
  },
});

describe(WhatIsNearbyWidget, () => {
  it('names the place beside the map', async () => {
    mountWhatIsNearby();

    expect(
      (await screen.findAllByText(listing.location.city)).length,
    ).toBeGreaterThan(0);
  });

  it('needs a page that is about one', async () => {
    mountWhatIsNearby({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWhatIsNearby({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWhatIsNearby({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePlacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WhatIsNearbyWidget);
    return repository;
  }
});

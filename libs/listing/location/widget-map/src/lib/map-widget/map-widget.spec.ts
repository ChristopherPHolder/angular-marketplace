import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  LocationSeed,
  provideLocationFakes,
} from '@marketplace/listing/location/testing';
import { MapWidget } from '../map-widget/map-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'around-here': [
      'Central station | 1.2 | Trains every ten minutes',
      'Old market | 0.6 | Parking next to it',
      'Ring road | 3.4 | Exit 12',
    ],
  },
});

describe(MapWidget, () => {
  it('names the place beside the map', async () => {
    mountMap();

    expect(
      (await screen.findAllByText(listing.location.city)).length,
    ).toBeGreaterThan(0);
  });

  it('needs a page that is about one', async () => {
    mountMap({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMap({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMap({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LocationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideLocationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MapWidget);
    return repository;
  }
});

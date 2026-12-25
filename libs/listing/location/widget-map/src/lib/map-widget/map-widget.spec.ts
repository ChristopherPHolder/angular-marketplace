import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideLocationFakes } from '@marketplace/listing/location/testing';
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

  function mountMap(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideLocationFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(MapWidget);
  }
});

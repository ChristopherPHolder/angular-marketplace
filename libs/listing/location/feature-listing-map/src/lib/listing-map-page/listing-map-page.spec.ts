import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideLocationFakes } from '@marketplace/listing/location/testing';
import { ListingMapPage } from '../listing-map-page/listing-map-page';

describe(ListingMapPage, () => {
  it('shows the part of town a listing is in', async () => {
    openPage('demo:1');

    expect(
      await screen.findByRole('heading', { name: /Harbour Town/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks for a listing first', async () => {
    openPage(undefined);

    expect(await screen.findByText('Choose something first')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage('demo:1', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('heading', { name: /Harbour Town/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(listingId: string | undefined, refusal?: number) {
    const listing = listingMother.build({
      id: 'demo:1',
      location: {
        city: 'Harbour Town',
        country: 'AT',
        coordinates: { latitude: 47.5, longitude: 9.7 },
      },
    });
    TestBed.configureTestingModule({
      providers: [
        provideLocationFakes({ listings: [listing] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { queryParams: of({ listingId }) },
        },
      ],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ListingMapPage);
    return fake;
  }
});

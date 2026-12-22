import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideMapSearchFakes } from '@marketplace/search/map-search/testing';
import { SearchOnAMapPage } from '../search-on-a-map-page/search-on-a-map-page';

describe(SearchOnAMapPage, () => {
  it('shows everything on the map and beside it', async () => {
    openPage();

    expect(await screen.findByText('2 in this part of the map')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.getAllByRole('link', { name: /Boat by the lake/ }).length,
    ).toBeGreaterThan(0);
  });

  it('says so when a search has no place on the map', async () => {
    openPage({ listings: [] });

    expect(await screen.findByText('Nothing here')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('2 in this part of the map')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const BOATS = [
    listingMother.build({ id: 'demo:1', title: 'Boat by the lake' }),
    listingMother.build({ id: 'demo:2', title: 'Boat by the sea' }),
  ];

  function openPage({
    listings = BOATS,
    refusal,
  }: {
    readonly listings?: readonly Listing[];
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMapSearchFakes({ listings }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SearchOnAMapPage);
    return fake;
  }
});

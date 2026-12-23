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
import { RouteMapWidget } from '../route-map-widget/route-map-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    route: [
      'From the station | Take bus 12 towards the harbour',
      'At the old market | Get off and walk past the fountain',
      'At the blue gate | Ring at the second door',
    ],
  },
});

describe(RouteMapWidget, () => {
  it('numbers the steps in their order', async () => {
    mountRouteMap();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*At the old market/);
  });

  it('disappears when there is nothing to show', async () => {
    mountRouteMap({ seed: { listings: [{ ...listing, attributes: {} }] } });

    const words = await screen.findByText(
      'The seller tells you the way after you book',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRouteMap({
      seed: { listings: [{ ...listing, attributes: {} }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'The seller tells you the way after you book',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountRouteMap({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRouteMap({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRouteMap();

    expect(
      (await screen.findAllByText('From the station')).length,
    ).toBeGreaterThan(0);
  });

  function mountRouteMap({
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
    TestBed.createComponent(RouteMapWidget);
    return repository;
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/blocks/places/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerPlaces, createFoundPlace } from '@marketplace/core/maps/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { storeMother } from '@marketplace/entities/store/testing';
import { StoreLocatorWidget } from '../store-locator-widget/store-locator-widget';

describe(StoreLocatorWidget, () => {
  it('puts the closest first', async () => {
    mountStoreLocator();
    TestBed.inject(ApiClientFake).onGet(
      'maps/places',
      answerPlaces([
        createFoundPlace('Lindenau', storeMother.list(3)[2].coordinates),
      ]),
    );

    await userEvent.type(
      await screen.findByRole('searchbox', {
        name: 'Street, town or postal code',
      }),
      'Lindenau{enter}',
    );

    expect(await screen.findByText('Closest to Lindenau')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.getAllByRole('button', { name: /store.*Harbour|store.*Mill/ })[0]
        .textContent,
    ).toContain('Lindenau store');
  });

  it('says so when it can’t find a place', async () => {
    mountStoreLocator();
    TestBed.inject(ApiClientFake).onGet('maps/places', answerPlaces([]));

    await userEvent.type(
      await screen.findByRole('searchbox', {
        name: 'Street, town or postal code',
      }),
      'Nowhere{enter}',
    );

    expect(
      await screen.findByText('We couldn’t find “Nowhere”'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says more about a store once somebody chooses it', async () => {
    mountStoreLocator();

    await userEvent.click(
      await screen.findByRole('button', {
        name: /Eastmere store.*Harbour Street/,
      }),
    );

    expect(
      await screen.findByRole('link', { name: '+00 555 0151' }),
    ).toHaveProperty('href', 'tel:+005550151');
  });

  it('leaves only stores that do what somebody needs', async () => {
    const [first, second] = storeMother.list(2, { status: 'open' });
    mountStoreLocator({
      seed: {
        stores: [
          { ...first, services: ['Repairs'] },
          { ...second, services: [] },
        ],
      },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Repairs' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', {
          name: new RegExp(second.name + '.*Mill'),
        }),
      )
      .toBeNull();
    expect(
      screen.getByRole('button', { name: new RegExp(first.name + '.*Street') }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountStoreLocator({
    seed = { stores: storeMother.list(3, { status: 'open' }) },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PlacesSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePlacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(StoreLocatorWidget);
  }
});

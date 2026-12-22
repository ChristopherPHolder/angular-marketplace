import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  answerSearch,
  createSearchResult,
} from '@marketplace/core/search/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  ResultsSeed,
  provideResultsFakes,
} from '@marketplace/search/results/testing';
import { ResultMapOptions } from '../result-map-options';
import { ResultMapSettings } from '../result-map-settings/result-map-settings';
import { ResultMapWidget } from '../result-map-widget/result-map-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Harbour loft',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 80, currency: 'EUR' },
    endsAt: '2026-03-12T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Blue tandem',
    categoryName: 'Bikes',
    sellerId: 'demo:5',
    sellerName: 'Harbour Supply',
    price: { amount: 420, currency: 'EUR' },
    endsAt: '2026-03-14T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:3',
    title: 'Garden room',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 950, currency: 'EUR' },
    endsAt: '2026-03-14T12:00:00Z',
  }),
];

describe(ResultMapWidget, () => {
  it('says in words what is on the map', async () => {
    mountResultMap({ design: 'split' });

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
    expect(screen.getByText('3 found')).toBeInstanceOf(HTMLElement);
  });

  it('brings up what somebody chose on the map', async () => {
    const api = mountResultMap({ design: 'full-screen' });
    api.onGet(
      'markets/wheels/search',
      createSearchResult(listings.slice(0, 1)),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: /Harbour loft/ }),
    );

    expect(
      await screen.findByRole('link', { name: /Harbour loft/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leaves the page to “no results” when nothing fits', async () => {
    const api = mountResultMap();
    api.onGet('markets/wheels/search', createSearchResult([]));

    const words = await screen.findByText(
      'Nothing fits what you are looking for',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when the search failed', async () => {
    const api = mountResultMap();
    api.fail('GET', 'markets/wheels/search', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('markets/wheels/search', answerSearch(listings));
    await userEvent.click(again);

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'When there is nothing to show': 'say' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ whenEmpty: 'say' });
  });

  function mountResultMap({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ResultsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResultsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', answerSearch(listings, { pageSize: 2 }));
    TestBed.createComponent(ResultMapWidget);
    return api;
  }

  function mountSettings(options: Partial<ResultMapOptions>) {
    const optionsChange = vi.fn<(options: Partial<ResultMapOptions>) => void>();
    TestBed.createComponent(ResultMapSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

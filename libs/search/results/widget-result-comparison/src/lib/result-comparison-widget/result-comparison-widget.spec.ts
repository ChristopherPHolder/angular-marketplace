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
import { ResultComparisonOptions } from '../result-comparison-options';
import { ResultComparisonSettings } from '../result-comparison-settings/result-comparison-settings';
import { ResultComparisonWidget } from '../result-comparison-widget/result-comparison-widget';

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

describe(ResultComparisonWidget, () => {
  it('compares no more than the market wants', async () => {
    const api = mountResultComparison({ options: { count: 2 } });
    api.onGet('markets/wheels/search', answerSearch(listings));

    await screen.findAllByText(/Blue tandem/);
    expect(screen.queryByText(/Garden room/)).toBeNull();
  });

  it('leaves out what has other attributes', async () => {
    const api = mountResultComparison();
    api.onGet(
      'markets/wheels/search',
      createSearchResult([
        listingMother.build({
          id: 'demo:1',
          title: 'Harbour loft',
          type: 'home',
        }),
        listingMother.build({
          id: 'demo:2',
          title: 'Blue tandem',
          type: 'bike',
        }),
      ]),
    );

    await screen.findAllByText(/Harbour loft/);
    expect(screen.queryByText(/Blue tandem/)).toBeNull();
  });

  it('leaves the page to “no results” when nothing fits', async () => {
    const api = mountResultComparison();
    api.onGet('markets/wheels/search', createSearchResult([]));

    const words = await screen.findByText(
      'Nothing fits what you are looking for',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when the search failed', async () => {
    const api = mountResultComparison();
    api.fail('GET', 'markets/wheels/search', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('markets/wheels/search', answerSearch(listings));
    await userEvent.click(again);

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it('says what matters', async () => {
    mountResultComparison();

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'How many to compare': 4 });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ count: 4 });
  });

  function mountResultComparison({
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
    TestBed.createComponent(ResultComparisonWidget);
    return api;
  }

  function mountSettings(options: Partial<ResultComparisonOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ResultComparisonOptions>) => void>();
    TestBed.createComponent(ResultComparisonSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

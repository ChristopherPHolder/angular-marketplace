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
import { GroupedResultsOptions } from '../grouped-results-options';
import { GroupedResultsSettings } from '../grouped-results-settings/grouped-results-settings';
import { GroupedResultsWidget } from '../grouped-results-widget/grouped-results-widget';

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

describe(GroupedResultsWidget, () => {
  it('has a shelf for each category', async () => {
    const api = mountGroupedResults();
    api.onGet(
      'markets/wheels/search',
      createSearchResult([
        listingMother.build({
          id: 'demo:1',
          categoryId: 'demo:1',
          categoryName: 'Homes',
        }),
        listingMother.build({
          id: 'demo:2',
          categoryId: 'demo:2',
          categoryName: 'Bikes',
        }),
        listingMother.build({
          id: 'demo:3',
          categoryId: 'demo:1',
          categoryName: 'Homes',
        }),
      ]),
    );

    await screen.findByRole('heading', { name: 'Homes' });
    expect(
      screen
        .getAllByRole('link', { name: 'See all' })
        .map((link) => link.getAttribute('href')),
    ).toEqual([
      '/wheels/discovery/categories/category/demo:1',
      '/wheels/discovery/categories/category/demo:2',
    ]);
  });

  it('leaves the page to “no results” when nothing fits', async () => {
    const api = mountGroupedResults();
    api.onGet('markets/wheels/search', createSearchResult([]));

    const words = await screen.findByText(
      'Nothing fits what you are looking for',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when the search failed', async () => {
    const api = mountGroupedResults();
    api.fail('GET', 'markets/wheels/search', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet('markets/wheels/search', answerSearch(listings));
    await userEvent.click(again);

    expect((await screen.findAllByText(/Harbour loft/)).length).toBeGreaterThan(
      0,
    );
  });

  it('says what matters', async () => {
    mountGroupedResults();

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

  function mountGroupedResults({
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
    TestBed.createComponent(GroupedResultsWidget);
    return api;
  }

  function mountSettings(options: Partial<GroupedResultsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<GroupedResultsOptions>) => void>();
    TestBed.createComponent(GroupedResultsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

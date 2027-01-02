import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { categoryMother } from '@marketplace/entities/category/testing';
import { RecentSearches } from '@marketplace/search/query/data-access';
import {
  QuerySeed,
  provideQueryFakes,
} from '@marketplace/search/query/testing';
import { SearchBarWidget } from '../search-bar-widget/search-bar-widget';

describe(SearchBarWidget, () => {
  it('leads to the results, and remembers the words', async () => {
    mountSearchBar();

    await userEvent.type(
      await screen.findByRole('combobox', {
        name: 'What are you looking for?',
      }),
      'road bike{Enter}',
    );

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results/results?q=road%20bike');
    expect(TestBed.inject(RecentSearches).texts()).toEqual(['road bike']);
  });

  it('leaves the filters of the results as they are, where a market wants that', async () => {
    mountSearchBar({ options: { keepsFilters: true } });
    const field = await screen.findByRole('combobox', {
      name: 'What are you looking for?',
    });
    await TestBed.inject(Router).navigateByUrl('/wheels?f.kind=Road&page=3');

    await userEvent.type(field, 'carbon{Enter}');

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results/results?q=carbon&f.kind=Road');
  });

  it('suggests what others look for', async () => {
    mountSearchBar();

    await userEvent.type(
      await screen.findByRole('combobox', {
        name: 'What are you looking for?',
      }),
      'roa',
    );

    await expect
      .poll(() =>
        [...document.querySelectorAll('option')].map(({ value }) => value),
      )
      .toContain('Road bike helmet');
  });

  it('looks in one category only', async () => {
    mountSearchBar({ design: 'with-category' });
    await screen.findByRole('option', { name: 'Bikes' });

    await userEvent.selectOptions(screen.getByLabelText('Category'), 'demo:3');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('f.categoryId=demo:3');
  });

  it('looks for a place as well', async () => {
    mountSearchBar({ design: 'with-place-and-dates' });

    await userEvent.type(await screen.findByLabelText('Where'), 'Eastmere');
    await userEvent.click(screen.getByRole('button', { name: 'Search' }));

    await expect.poll(() => TestBed.inject(Router).url).toContain('q=Eastmere');
  });

  it('opens with the whole screen to itself where a market wants that', async () => {
    mountSearchBar();
    useMarket({ market: 'wheels', interactions: { searching: 'full-screen' } });

    await userEvent.click(
      await screen.findByRole('combobox', {
        name: 'What are you looking for?',
      }),
    );

    const dialog = within(
      await screen.findByRole('dialog', { name: 'Search' }),
    );
    expect(dialog.getByLabelText('What are you looking for?')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountSearchBar({
    seed = {
      categories: [
        categoryMother.build({
          id: 'demo:3',
          name: 'Bikes',
          status: 'visible',
        }),
      ],
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: QuerySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQueryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/suggestions', ['Road bike', 'Road bike helmet']);
    TestBed.createComponent(SearchBarWidget);
    return api;
  }
});

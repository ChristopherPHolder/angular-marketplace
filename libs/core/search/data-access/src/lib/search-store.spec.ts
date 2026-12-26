import { Component, Type, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  SearchStore,
  injectSearch,
  provideSearch,
  provideSharedSearch,
} from './search-store';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { answerSearch } from '@marketplace/core/search/testing';

describe(SearchStore, () => {
  it('starts with the search in the address', async () => {
    const { store, titles } = await openResults('/search?q=loft&sort=-rent');

    expect(store.query()).toMatchObject({ text: 'loft', sort: '-rent' });
    await expect.poll(titles).toEqual(['Harbour loft', 'Attic loft']);
  });

  it('writes a filter to the address and starts on the first page', async () => {
    const { store, titles, url } = await openResults('/search?page=2&view=map');

    await store.filter({ rent: { max: 800 } });

    expect(url()).toBe('/search?view=map&f.rent=..800');
    await expect.poll(titles).toEqual(['Garden room']);
  });

  it('keeps the words when the filters are cleared', async () => {
    const { store, url } = await openResults('/search?q=loft&f.rent=..800');

    await store.clearFilters();

    expect(url()).toBe('/search?q=loft');
  });

  it('keeps showing the last results while the next load', async () => {
    const { store, titles, api } = await openResults('/search?q=garden');
    await expect.poll(titles).toEqual(['Garden room']);

    api.onGet('search', new Promise(() => undefined));
    await store.search('loft');

    await expect.poll(store.isLoading).toBe(true);
    expect(titles()).toEqual(['Garden room']);
  });

  it('can be tried again after a failure', async () => {
    const { store, titles, api } = await openResults('/search?q=garden');
    api.fail('GET', 'search', 503);
    await store.search('attic');
    await expect.poll(store.error).toMatchObject({ status: 503 });

    api.onGet('search', answerSearch(homes));
    store.reload();

    await expect.poll(titles).toEqual(['Attic loft']);
  });

  const homes = [
    { title: 'Harbour loft', rent: 1200 },
    { title: 'Attic loft', rent: 900 },
    { title: 'Garden room', rent: 700 },
  ];

  it('adds what a page always asks for, but not to the address', async () => {
    const { titles, url } = await openResults('/cheap?sort=rent');

    await expect.poll(titles).toEqual(['Garden room', 'Attic loft']);
    expect(url()).toBe('/cheap?sort=rent');
  });

  it('doesn’t mix up searches that always ask for something else', async () => {
    const { harness, page } = await openSearch('/search', ResultsPage);
    await expect.poll(() => page.store.result()?.total).toBe(3);

    const cheap = await harness.navigateByUrl('/cheap', CheapPage);

    expect(cheap.store.result()).toBeUndefined();
    await expect.poll(() => cheap.store.result()?.total).toBe(2);
  });

  it('shows more below what is there', async () => {
    const { store, api, url } = await openResults('/search?sort=rent');
    api.onGet('search', answerSearch(homes, { pageSize: 2 }));
    store.reload();
    const shown = () => store.shown().items.map(({ title }) => title);
    await expect.poll(shown).toEqual(['Garden room', 'Attic loft']);

    await store.showMore();

    await expect
      .poll(shown)
      .toEqual(['Garden room', 'Attic loft', 'Harbour loft']);
    expect(url()).toBe('/search?sort=rent&page=2');
  });

  it('starts over with another search', async () => {
    const { store } = await openResults('/search?q=garden');
    const shown = () => store.shown().items.map(({ title }) => title);
    await expect.poll(shown).toEqual(['Garden room']);

    await store.search('attic');

    await expect.poll(shown).toEqual(['Attic loft']);
  });

  it('is one search for a page and the widgets on it', async () => {
    const { page } = await openSearch('/widgets?q=attic', PageWithWidget);

    expect(page.widget().store).toBe(page.store);
  });

  it('is a search of its own, for all there is, for a widget on any other page', async () => {
    const { page, api } = await openSearch('/start?q=attic', StartPage);

    await expect
      .poll(() => page.widget().store.result()?.items)
      .toMatchObject([{ title: 'Attic loft' }]);
    expect(api.reads).toHaveLength(1);
  });

  async function openResults(url: string) {
    const { page, ...others } = await openSearch(url, ResultsPage);
    const { store } = page;
    const titles = () => store.result()?.items.map(({ title }) => title);
    return { ...others, store, titles };
  }

  async function openSearch<T>(url: string, type: Type<T>) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideMarket({ market: 'wheels' }),
        provideRouter([
          { path: 'search', component: ResultsPage },
          { path: 'cheap', component: CheapPage },
          { path: 'widgets', component: PageWithWidget },
          { path: 'start', component: StartPage },
        ]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('search', answerSearch(homes));
    api.onGet('markets/wheels/search', answerSearch(homes));
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl(url, type);
    return {
      api,
      harness,
      page,
      url: () => TestBed.inject(Router).url,
    };
  }
});

@Component({
  selector: 'core-results-page',
  template: '',
  providers: [provideSearch({ path: 'search' })],
})
class ResultsPage {
  readonly store = injectSearch<{ title: string }>();
}

@Component({
  selector: 'core-cheap-page',
  template: '',
  providers: [
    provideSearch(() => ({ path: 'search', always: { rent: { max: 1000 } } })),
  ],
})
class CheapPage extends ResultsPage {}

@Component({
  selector: 'core-search-widget',
  template: '',
  providers: [provideSharedSearch()],
})
class SearchWidget {
  readonly store = injectSearch<{ title: string }>();
}

@Component({
  selector: 'core-page-with-widget',
  imports: [SearchWidget],
  template: '<core-search-widget />',
  providers: [provideSearch({ path: 'search' })],
})
class PageWithWidget extends ResultsPage {
  readonly widget = viewChild.required(SearchWidget);
}

@Component({
  selector: 'core-start-page',
  imports: [SearchWidget],
  template: '<core-search-widget />',
})
class StartPage {
  readonly widget = viewChild.required(SearchWidget);
}

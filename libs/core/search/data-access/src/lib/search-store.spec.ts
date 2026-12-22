import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { SearchStore, injectSearch, provideSearch } from './search-store';
import { answerSearch } from '@marketplace/core/search/testing';

describe(SearchStore, () => {
  it('starts with the search in the address', async () => {
    const { store, titles } = await openSearch('/search?q=loft&sort=-rent');

    expect(store.query()).toMatchObject({ text: 'loft', sort: '-rent' });
    await expect.poll(titles).toEqual(['Harbour loft', 'Attic loft']);
  });

  it('writes a filter to the address and starts on the first page', async () => {
    const { store, titles, url } = await openSearch('/search?page=2&view=map');

    await store.filter({ rent: { max: 800 } });

    expect(url()).toBe('/search?view=map&f.rent=..800');
    await expect.poll(titles).toEqual(['Garden room']);
  });

  it('keeps the words when the filters are cleared', async () => {
    const { store, url } = await openSearch('/search?q=loft&f.rent=..800');

    await store.clearFilters();

    expect(url()).toBe('/search?q=loft');
  });

  it('keeps showing the last results while the next load', async () => {
    const { store, titles, api } = await openSearch('/search?q=garden');
    await expect.poll(titles).toEqual(['Garden room']);

    api.onGet('search', new Promise(() => undefined));
    await store.search('loft');

    await expect.poll(store.isLoading).toBe(true);
    expect(titles()).toEqual(['Garden room']);
  });

  it('can be tried again after a failure', async () => {
    const { store, titles, api } = await openSearch('/search?q=garden');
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
    const { titles, url } = await openSearch('/cheap?sort=rent');

    await expect.poll(titles).toEqual(['Garden room', 'Attic loft']);
    expect(url()).toBe('/cheap?sort=rent');
  });

  async function openSearch(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideRouter([
          { path: 'search', component: ResultsPage },
          { path: 'cheap', component: CheapPage },
        ]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('search', answerSearch(homes));
    const harness = await RouterTestingHarness.create();
    const { store } = await harness.navigateByUrl(url, ResultsPage);
    return {
      api,
      store,
      titles: () => store.result()?.items.map(({ title }) => title),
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

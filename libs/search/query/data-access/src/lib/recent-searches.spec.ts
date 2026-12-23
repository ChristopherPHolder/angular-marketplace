import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideConsentFake } from '@marketplace/core/consent/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { RecentSearches } from './recent-searches';

describe(RecentSearches, () => {
  it('has the last search first, and none twice', () => {
    const searches = createStore();

    searches.remember('road bike');
    searches.remember('oak table');
    searches.remember(' Road bike ');

    expect(searches.texts()).toEqual(['Road bike', 'oak table']);
  });

  it('ignores a search for nothing', () => {
    const searches = createStore();

    searches.remember('  ');

    expect(searches.texts()).toEqual([]);
  });

  it('forgets one, or all of them', () => {
    const searches = createStore();
    searches.remember('lamp');
    searches.remember('chair');

    searches.forget('lamp');
    expect(searches.texts()).toEqual(['chair']);

    searches.clear();
    expect(TestBed.inject(BrowserStorageFake).get('searches:wheels')).toEqual(
      [],
    );
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBrowserStorageFake(),
        provideConsentFake(['suggestions']),
      ],
    });
    return TestBed.inject(RecentSearches);
  }
});

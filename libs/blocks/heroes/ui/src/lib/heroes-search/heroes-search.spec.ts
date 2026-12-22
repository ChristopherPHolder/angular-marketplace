import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { HeroesSearch } from '../heroes-search/heroes-search';

describe(HeroesSearch, () => {
  it('leads to what somebody looks for', async () => {
    mountSearch();
    const user = userEvent.setup();

    await user.type(
      await screen.findByRole('searchbox', { name: 'Search' }),
      ' oak bench {enter}',
    );

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/search/results?q=oak%20bench');
  });

  it('works as a plain form before the page is ready', async () => {
    mountSearch();

    await expect
      .poll(() => screen.getByRole('search').getAttribute('action'))
      .toBe('/wheels/search/results');
  });

  function mountSearch() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(HeroesSearch);
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SearchHeroWidget } from '../search-hero-widget/search-hero-widget';

describe(SearchHeroWidget, () => {
  it.each(['centred', 'split', 'with-map'])(
    'says what matters as “%s”',
    async (design) => {
      mountSearchHero({ design });

      expect((await screen.findAllByRole('search')).length).toBeGreaterThan(0);
    },
  );

  function mountSearchHero({
    seed = { listings: listingMother.list(4, { status: 'live' }) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HeroesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SearchHeroWidget);
  }
});

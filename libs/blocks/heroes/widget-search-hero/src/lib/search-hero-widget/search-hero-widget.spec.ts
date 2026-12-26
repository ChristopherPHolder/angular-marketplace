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
  it.each(['centred', 'split', 'with-map', 'with-picture'])(
    'says what matters as “%s”',
    async (design) => {
      mountSearchHero({ design });

      expect((await screen.findAllByRole('search')).length).toBeGreaterThan(0);
    },
  );

  it('has a picture of the market, a tab and links below the question', async () => {
    mountSearchHero({
      design: 'with-picture',
      options: {
        title: 'Boats for sale',
        tab: 'Boats',
        picture: '/market-files/harbour/hero.jpg',
        linksTitle: 'For sale:',
        links: [{ label: 'Yachts', link: 'search/results?f.kind=Yacht' }],
      },
    });

    await screen.findByRole('heading', { level: 1, name: 'Boats for sale' });
    expect(document.querySelector('img')?.getAttribute('src')).toBe(
      '/market-files/harbour/hero.jpg',
    );
    expect(screen.getByText('Boats')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Yachts' }).getAttribute('href'),
    ).toContain('/search/results?f.kind=Yacht');
  });

  it('takes no picture from somebody else', async () => {
    mountSearchHero({
      design: 'with-picture',
      options: { picture: 'https://example.com/hero.jpg' },
    });

    await screen.findByRole('search');
    expect(document.querySelector('img')).toBeNull();
  });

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

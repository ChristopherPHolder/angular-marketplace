import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BrandWallWidget } from '../brand-wall-widget/brand-wall-widget';

describe(BrandWallWidget, () => {
  it('shows the picture of a brand that has one', async () => {
    mountBrandWall({
      options: { brands: [{ brand: 'Alder & Sons', picture: 'data:,' }] },
    });

    expect(await screen.findByAltText('Alder & Sons')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leads to what there is of a brand, or nowhere without an address', async () => {
    mountBrandWall({
      options: {
        brands: [
          { brand: 'Velmora', link: 'search/results?q=Velmora' },
          { brand: 'Tarnwick' },
        ],
      },
    });

    expect(await screen.findByRole('link', { name: 'Velmora' })).toHaveProperty(
      'search',
      '?q=Velmora',
    );
    expect(screen.queryByRole('link', { name: 'Tarnwick' })).toBeNull();
  });

  it.each(['logos', 'cards'])('says what matters as “%s”', async (design) => {
    mountBrandWall({ design });

    expect((await screen.findAllByText('Oskelund')).length).toBeGreaterThan(0);
  });

  function mountBrandWall({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ShowcasesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(BrandWallWidget);
  }
});

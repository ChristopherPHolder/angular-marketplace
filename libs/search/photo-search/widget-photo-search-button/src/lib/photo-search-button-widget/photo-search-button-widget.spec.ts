import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PhotoSearchSeed,
  providePhotoSearchFakes,
} from '@marketplace/search/photo-search/testing';
import { PhotoSearchButtonWidget } from '../photo-search-button-widget/photo-search-button-widget';

describe(PhotoSearchButtonWidget, () => {
  it('leads to the page where it happens', async () => {
    mountPhotoSearchButton();

    const link = await screen.findByRole('link', {
      name: 'Search with a photo',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/search/photo-search/search-by-photo');
  });

  it('says what matters', async () => {
    mountPhotoSearchButton();

    expect(
      (await screen.findAllByRole('link', { name: 'Search with a photo' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountPhotoSearchButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PhotoSearchSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePhotoSearchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(PhotoSearchButtonWidget);
  }
});

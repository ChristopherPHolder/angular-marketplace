import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PhotoSearchSeed,
  providePhotoSearchFakes,
} from '@marketplace/search/photo-search/testing';
import { PhotoSearchButtonOptions } from '../photo-search-button-options';
import { PhotoSearchButtonSettings } from '../photo-search-button-settings/photo-search-button-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<PhotoSearchButtonOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PhotoSearchButtonOptions>) => void>();
    TestBed.createComponent(PhotoSearchButtonSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

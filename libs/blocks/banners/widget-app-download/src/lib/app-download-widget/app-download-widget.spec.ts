import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AppDownloadWidget } from '../app-download-widget/app-download-widget';

describe(AppDownloadWidget, () => {
  it('leaves out a store the app isn’t in', async () => {
    mountAppDownload({ options: { android: '' } });

    expect(
      await screen.findByRole('link', { name: 'For iPhone and iPad' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'For Android' })).toBeNull();
  });

  it('has a link beside the code, for the phone somebody holds already', async () => {
    mountAppDownload();

    expect(
      await screen.findByRole('link', { name: 'For Android' }),
    ).toHaveProperty('href', 'https://example.com/app/android');
    expect(
      screen.getByRole('img', { name: 'Code that leads to the app' }),
    ).toBeInstanceOf(Element);
  });

  it('says what matters', async () => {
    mountAppDownload();

    expect(
      (await screen.findAllByText('Take the market with you')).length,
    ).toBeGreaterThan(0);
  });

  function mountAppDownload({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BannersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(AppDownloadWidget);
  }
});

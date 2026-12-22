import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { AppDownloadOptions } from '../app-download-options';
import { AppDownloadSettings } from '../app-download-settings/app-download-settings';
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
    mountAppDownload({ design: 'scan-a-code' });

    expect(
      await screen.findByRole('link', { name: 'Get the app' }),
    ).toHaveProperty('href', 'https://example.com/app');
    expect(
      screen.getByRole('img', { name: 'Code that leads to the app' }),
    ).toBeInstanceOf(Element);
  });

  it.each(['store-buttons', 'scan-a-code', 'phone-preview'])(
    'says what matters as “%s”',
    async (design) => {
      mountAppDownload({ design });

      expect(
        (await screen.findAllByText('Take the market with you')).length,
      ).toBeGreaterThan(0);
    },
  );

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

  function mountAppDownload({
    seed = { listings: listingMother.list(4) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BannersSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(AppDownloadWidget);
  }

  function mountSettings(options: Partial<AppDownloadOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AppDownloadOptions>) => void>();
    TestBed.createComponent(AppDownloadSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

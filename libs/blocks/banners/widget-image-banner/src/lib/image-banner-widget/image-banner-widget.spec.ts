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
import { ImageBannerOptions } from '../image-banner-options';
import { ImageBannerSettings } from '../image-banner-settings/image-banner-settings';
import { ImageBannerWidget } from '../image-banner-widget/image-banner-widget';

describe(ImageBannerWidget, () => {
  it('shows the pictures of a market that has its own', async () => {
    mountImageBanner({
      options: { pictures: [{ address: 'data:,', shows: 'Our street' }] },
    });

    expect(await screen.findByAltText('Our street')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      screen.queryByAltText(listingMother.list(1)[0].pictures[0].alt),
    ).toBeNull();
  });

  it('shows something new from the market until then', async () => {
    mountImageBanner();

    expect(
      await screen.findByAltText(listingMother.list(1)[0].pictures[0].alt),
    ).toBeInstanceOf(HTMLElement);
  });

  it.each(['full-width', 'split', 'overlay', 'framed', 'two-images'])(
    'says what matters as “%s”',
    async (design) => {
      mountImageBanner({ design });

      expect(
        (await screen.findAllByText('Have a look around')).length,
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

  function mountImageBanner({
    seed = {
      listings: listingMother.list(2, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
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
    TestBed.createComponent(ImageBannerWidget);
  }

  function mountSettings(options: Partial<ImageBannerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ImageBannerOptions>) => void>();
    TestBed.createComponent(ImageBannerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

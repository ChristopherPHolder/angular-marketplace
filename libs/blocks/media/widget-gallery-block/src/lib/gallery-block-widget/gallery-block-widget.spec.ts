import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/blocks/media/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { GalleryBlockOptions } from '../gallery-block-options';
import { GalleryBlockSettings } from '../gallery-block-settings/gallery-block-settings';
import { GalleryBlockWidget } from '../gallery-block-widget/gallery-block-widget';

describe(GalleryBlockWidget, () => {
  it('shows a picture over the whole screen', async () => {
    mountGalleryBlock({
      options: { pictures: [{ address: 'data:,', shows: 'Our street' }] },
    });

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    expect(await screen.findByRole('button', { name: 'Close' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it.each(['mosaic', 'strip'])('says what matters as “%s”', async (design) => {
    mountGalleryBlock({ design });

    expect(
      (await screen.findAllByText('Have a look inside')).length,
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

  function mountGalleryBlock({
    seed = {
      listings: listingMother.list(6, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: MediaSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMediaFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(GalleryBlockWidget);
  }

  function mountSettings(options: Partial<GalleryBlockOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<GalleryBlockOptions>) => void>();
    TestBed.createComponent(GalleryBlockSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

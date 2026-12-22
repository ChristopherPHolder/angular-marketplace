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
import { ImageBlockOptions } from '../image-block-options';
import { ImageBlockSettings } from '../image-block-settings/image-block-settings';
import { ImageBlockWidget } from '../image-block-widget/image-block-widget';

describe(ImageBlockWidget, () => {
  it('says below the picture what a market wrote', async () => {
    mountImageBlock({
      options: {
        ...{ pictures: [{ address: 'data:,', shows: 'Our street' }] },
        caption: 'Where it all began',
        link: 'search/results',
      },
    });

    expect(await screen.findByText('Where it all began')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('link', { name: 'Our street' })).toHaveProperty(
      'pathname',
      '/wheels/search/results',
    );
  });

  it('says what matters', async () => {
    mountImageBlock();

    expect(
      (await screen.findAllByAltText(listingMother.list(1)[0].pictures[0].alt))
        .length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'Line below it': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ caption: 'Something of our own' });
  });

  function mountImageBlock({
    seed = {
      listings: listingMother.list(2, {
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
    TestBed.createComponent(ImageBlockWidget);
  }

  function mountSettings(options: Partial<ImageBlockOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ImageBlockOptions>) => void>();
    TestBed.createComponent(ImageBlockSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

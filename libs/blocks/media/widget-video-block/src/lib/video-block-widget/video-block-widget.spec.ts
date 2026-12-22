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
import { VideoBlockOptions } from '../video-block-options';
import { VideoBlockSettings } from '../video-block-settings/video-block-settings';
import { VideoBlockWidget } from '../video-block-widget/video-block-widget';

describe(VideoBlockWidget, () => {
  it('loads no more than it has to before somebody plays it', async () => {
    mountVideoBlock();

    await screen.findByRole('button', { name: /^Play/ });

    expect(document.querySelector('video')?.preload).not.toBe('auto');
  });

  it('says what matters', async () => {
    mountVideoBlock();

    expect(
      (await screen.findAllByText('See how it is done')).length,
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

  function mountVideoBlock({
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
    TestBed.createComponent(VideoBlockWidget);
  }

  function mountSettings(options: Partial<VideoBlockOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VideoBlockOptions>) => void>();
    TestBed.createComponent(VideoBlockSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/listing/media/testing';
import { VideoPlayerOptions } from '../video-player-options';
import { VideoPlayerSettings } from '../video-player-settings/video-player-settings';
import { VideoPlayerWidget } from '../video-player-widget/video-player-widget';

const listing = listingMother.build({
  id: 'demo:1',
  videoAddress: '/media/walk-around.mp4',
});

describe(VideoPlayerWidget, () => {
  it('has something to play, with its name below it', async () => {
    mountVideoPlayer();

    const figures = await screen.findAllByRole('figure');
    expect(figures).toHaveLength(1);
    expect(figures[0].textContent).toContain(listing.title);
    expect(figures[0].querySelector('video')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountVideoPlayer({
      seed: { listings: [{ ...listing, videoAddress: undefined }] },
    });

    const words = await screen.findByText('There is no video yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVideoPlayer({
      seed: { listings: [{ ...listing, videoAddress: undefined }] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no video yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountVideoPlayer({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVideoPlayer({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountVideoPlayer();

    expect((await screen.findAllByText(listing.title)).length).toBeGreaterThan(
      0,
    );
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

  function mountVideoPlayer({
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MediaSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMediaFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VideoPlayerWidget);
    return repository;
  }

  function mountSettings(options: Partial<VideoPlayerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<VideoPlayerOptions>) => void>();
    TestBed.createComponent(VideoPlayerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

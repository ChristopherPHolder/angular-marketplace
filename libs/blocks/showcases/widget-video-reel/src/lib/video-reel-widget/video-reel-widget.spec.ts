import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { VideoReelOptions } from '../video-reel-options';
import { VideoReelSettings } from '../video-reel-settings/video-reel-settings';
import { VideoReelWidget } from '../video-reel-widget/video-reel-widget';

describe(VideoReelWidget, () => {
  it('leaves out what has no video', async () => {
    const [first, second] = listingMother.list(2, {
      status: 'live',
      videoAddress: undefined,
    });
    mountVideoReel({
      seed: {
        listings: [first, { ...second, videoAddress: '/demo/tour.mp4' }],
      },
    });

    expect(await screen.findByText(second.title)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(first.title)).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountVideoReel({ seed: { listings: [] } });

    const words = await screen.findByText('There are no videos yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVideoReel({ seed: { listings: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There are no videos yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVideoReel({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['vertical', 'horizontal'])(
    'says what matters as “%s”',
    async (design) => {
      mountVideoReel({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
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

  function mountVideoReel({
    seed = {
      listings: listingMother.list(4, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
        videoAddress: '/demo/tour.mp4',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShowcasesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VideoReelWidget);
    return repository;
  }

  function mountSettings(options: Partial<VideoReelOptions>) {
    const optionsChange = vi.fn<(options: Partial<VideoReelOptions>) => void>();
    TestBed.createComponent(VideoReelSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

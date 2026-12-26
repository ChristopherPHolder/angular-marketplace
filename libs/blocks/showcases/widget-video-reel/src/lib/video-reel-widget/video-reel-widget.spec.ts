import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ShowcasesSeed,
  provideShowcasesFakes,
} from '@marketplace/blocks/showcases/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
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

  it.each(['vertical', 'horizontal'])(
    'says what matters as “%s”',
    async (design) => {
      mountVideoReel({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountVideoReel({
    seed = {
      listings: listingMother.list(4, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
        videoAddress: '/demo/tour.mp4',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShowcasesSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VideoReelWidget);
  }
});

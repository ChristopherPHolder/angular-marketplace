import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideMediaFakes } from '@marketplace/listing/media/testing';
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

  function mountVideoPlayer(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideMediaFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VideoPlayerWidget);
  }
});

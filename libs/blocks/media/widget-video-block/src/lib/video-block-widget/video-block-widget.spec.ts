import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMediaFakes } from '@marketplace/blocks/media/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { VideoBlockWidget } from '../video-block-widget/video-block-widget';

describe(VideoBlockWidget, () => {
  it('loads no more than it has to before somebody plays it', async () => {
    mountVideoBlock();

    await screen.findByRole('button', { name: /^Play/ });

    expect(document.querySelector('video')?.preload).not.toBe('auto');
  });

  function mountVideoBlock(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMediaFakes({
          listings: listingMother.list(2, {
            status: 'live',
            publishedAt: '2026-03-01T09:00:00Z',
          }),
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VideoBlockWidget);
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMediaFakes } from '@marketplace/blocks/media/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { AudioBlockWidget } from '../audio-block-widget/audio-block-widget';

describe(AudioBlockWidget, () => {
  it('can be read instead', async () => {
    mountAudioBlock({ options: { transcript: 'discovery/guides' } });

    expect(
      await screen.findByRole('link', { name: 'Read it instead' }),
    ).toHaveProperty('pathname', '/wheels/discovery/guides');
    expect(screen.getByLabelText('Listen in').getAttribute('preload')).toBe(
      'none',
    );
  });

  function mountAudioBlock(placed: Partial<PlacedWidget> = {}) {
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
    TestBed.createComponent(AudioBlockWidget);
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  MediaSeed,
  provideMediaFakes,
} from '@marketplace/blocks/media/testing';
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

  it('says what matters', async () => {
    mountAudioBlock();

    expect((await screen.findAllByText('Listen in')).length).toBeGreaterThan(0);
  });

  function mountAudioBlock({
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
    TestBed.createComponent(AudioBlockWidget);
  }
});

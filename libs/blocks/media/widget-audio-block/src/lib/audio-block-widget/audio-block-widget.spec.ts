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
import { AudioBlockOptions } from '../audio-block-options';
import { AudioBlockSettings } from '../audio-block-settings/audio-block-settings';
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

  function mountSettings(options: Partial<AudioBlockOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<AudioBlockOptions>) => void>();
    TestBed.createComponent(AudioBlockSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

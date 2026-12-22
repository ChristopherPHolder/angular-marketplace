import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { VideoHeroOptions } from '../video-hero-options';
import { VideoHeroSettings } from '../video-hero-settings/video-hero-settings';
import { VideoHeroWidget } from '../video-hero-widget/video-hero-widget';

describe(VideoHeroWidget, () => {
  it('has a button to play it with, and one can stop what moves by itself', async () => {
    mountVideoHero();

    expect(
      await screen.findByRole('button', { name: 'Play: Made to be used' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('shows only the picture without a video', async () => {
    mountVideoHero({
      options: {
        video: '',
        pictures: [{ address: '/orchard.webp', shows: 'An orchard' }],
      },
    });

    expect(
      await screen.findByRole('img', { name: 'An orchard' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: /Play/ })).toBeNull();
  });

  it('says what matters', async () => {
    mountVideoHero();

    expect(
      (await screen.findAllByText(/^Made to be used$/)).length,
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

  function mountVideoHero({
    seed = {
      listings: listingMother.list(2, {
        status: 'live',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HeroesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(VideoHeroWidget);
  }

  function mountSettings(options: Partial<VideoHeroOptions>) {
    const optionsChange = vi.fn<(options: Partial<VideoHeroOptions>) => void>();
    TestBed.createComponent(VideoHeroSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

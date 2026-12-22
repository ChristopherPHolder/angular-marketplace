import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SliderHeroOptions } from '../slider-hero-options';
import { SliderHeroSettings } from '../slider-hero-settings/slider-hero-settings';
import { SliderHeroWidget } from '../slider-hero-widget/slider-hero-widget';

describe(SliderHeroWidget, () => {
  it('shows the next one when somebody asks for it', async () => {
    mountSliderHero({ design: 'fade', options: { seconds: 0 } });
    const [first, second] = listingMother.list(2);
    const isShown = (name: string) =>
      !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.title);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isShown(second.title)).toBe(true);
    expect(isShown(first.title)).toBe(false);
  });

  it('shows the slides of a market that has its own', async () => {
    mountSliderHero({
      options: {
        slides: [
          {
            title: 'Winter fair',
            text: 'Two days',
            link: 'discovery/events',
            picture: '',
          },
        ],
      },
    });

    expect(
      await screen.findByRole('link', { name: /Winter fair/ }),
    ).toHaveProperty('pathname', '/wheels/discovery/events');
    expect(screen.queryByText(listingMother.list(1)[0].title)).toBeNull();
  });

  it.each([
    'fade',
    'slide',
    'stacked-cards',
    'with-thumbnails',
    'with-progress',
  ])('says what matters as “%s”', async (design) => {
    mountSliderHero({ design });

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'How many listings, without slides of your own': 6 });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ count: 6 });
  });

  function mountSliderHero({
    seed = {
      listings: listingMother.list(4, { status: 'live', favorites: 12 }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: HeroesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SliderHeroWidget);
  }

  function mountSettings(options: Partial<SliderHeroOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SliderHeroOptions>) => void>();
    TestBed.createComponent(SliderHeroSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHeroesFakes } from '@marketplace/blocks/heroes/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { SliderHeroWidget } from '../slider-hero-widget/slider-hero-widget';

describe(SliderHeroWidget, () => {
  it('shows the next one when somebody asks for it', async () => {
    mountSliderHero({ options: { seconds: 0 } });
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

  function mountSliderHero(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes({
          listings: listingMother.list(4, { status: 'live', favorites: 12 }),
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(SliderHeroWidget);
  }
});

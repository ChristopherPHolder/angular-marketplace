import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideListingsFakes } from '@marketplace/blocks/listings/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ListingCarouselWidget } from '../listing-carousel-widget/listing-carousel-widget';

describe(ListingCarouselWidget, () => {
  it('leads to each of them', async () => {
    mountListingCarousel();

    expect(
      (
        await screen.findAllByRole('link', {
          name: new RegExp(listingMother.list(1)[0].title),
        })
      )[0],
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it('brings the next one to the front', async () => {
    mountListingCarousel({ design: 'coverflow' });
    const [first, second] = listingMother.list(2);
    const isInFront = (name: string) =>
      !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.title);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isInFront(second.title)).toBe(true);
    expect(isInFront(first.title)).toBe(false);
  });

  it.each(['peek', 'coverflow', 'full-bleed'])(
    'says what matters as “%s”',
    async (design) => {
      mountListingCarousel({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountListingCarousel({ ...placed }: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideListingsFakes({
          listings: listingMother.list(5, {
            status: 'live',
            favorites: 9,
            publishedAt: '2026-03-01T09:00:00Z',
          }),
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ListingCarouselWidget);
  }
});

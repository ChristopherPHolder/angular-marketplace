import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideShowcasesFakes } from '@marketplace/blocks/showcases/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { LookbookWidget } from '../lookbook-widget/lookbook-widget';

describe(LookbookWidget, () => {
  it('says what stands where on the picture of a market', async () => {
    mountLookbook({
      options: {
        picture: '/room.webp',
        shows: 'A room',
        spots: [{ listing: 'demo:2', left: 30, top: 60 }],
      },
    });
    const [, second] = listingMother.list(2);

    await userEvent.click(
      await screen.findByRole('button', { name: second.title }),
    );

    expect(
      await screen.findByRole('link', { name: new RegExp(second.title) }),
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:2');
    expect(screen.getByRole('img', { name: 'A room' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it.each(['hotspots', 'collage'])(
    'says what matters as “%s”',
    async (design) => {
      mountLookbook({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountLookbook(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowcasesFakes({
          listings: listingMother.list(5, {
            status: 'live',
            publishedAt: '2026-03-01T09:00:00Z',
          }),
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(LookbookWidget);
  }
});

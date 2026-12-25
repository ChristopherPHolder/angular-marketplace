import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { reviewMother } from '@marketplace/entities/review/testing';
import { provideReviewsFakes } from '@marketplace/listing/reviews/testing';
import { ReviewPhotosWidget } from '../review-photos-widget/review-photos-widget';

describe(ReviewPhotosWidget, () => {
  it('opens the picture somebody pressed in full screen', async () => {
    mountReviewPhotos();

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Show picture 1 in full screen',
      }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText(/^Drawing/)[0]).toBeInstanceOf(HTMLElement);
  });

  it('shows every picture', async () => {
    mountReviewPhotos();

    expect(
      await screen.findAllByRole('button', { name: /^Show picture/ }),
    ).toHaveLength(8);
  });

  it.each(['strip', 'mosaic'])('says what matters as “%s”', async (design) => {
    mountReviewPhotos({ design });

    expect((await screen.findAllByAltText(/^Drawing/)).length).toBeGreaterThan(
      0,
    );
  });

  function mountReviewPhotos(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewsFakes({ reviews: reviewMother.list(4) }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ReviewPhotosWidget);
  }
});

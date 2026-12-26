import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  SocialProofSeed,
  provideSocialProofFakes,
} from '@marketplace/blocks/social-proof/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { reviewMother } from '@marketplace/entities/review/testing';
import { RatingBarWidget } from '../rating-bar-widget/rating-bar-widget';

describe(RatingBarWidget, () => {
  it('counts everybody, also who was not happy', async () => {
    const [first, second] = reviewMother.list(2);
    mountRatingBar({
      seed: {
        reviews: [
          { ...first, status: 'published', rating: 5 },
          { ...second, status: 'published', rating: 2 },
        ],
      },
    });

    expect(await screen.findByText('3.5 of 5')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('from 2 reviews')).toBeInstanceOf(HTMLElement);
  });

  function mountRatingBar({
    seed = {
      reviews: reviewMother.list(4, { status: 'published', rating: 4 }),
    },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SocialProofSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSocialProofFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RatingBarWidget);
  }
});

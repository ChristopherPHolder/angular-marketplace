import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SocialProofSeed,
  provideSocialProofFakes,
} from '@marketplace/blocks/social-proof/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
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

  it('disappears when there is nothing to show', async () => {
    mountRatingBar({ seed: { reviews: [] } });

    const words = await screen.findByText('Nobody wrote a review yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRatingBar({ seed: { reviews: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody wrote a review yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRatingBar({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRatingBar();

    expect((await screen.findAllByText('4 of 5')).length).toBeGreaterThan(0);
  });

  function mountRatingBar({
    seed = {
      reviews: reviewMother.list(4, { status: 'published', rating: 4 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SocialProofSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSocialProofFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RatingBarWidget);
    return repository;
  }
});

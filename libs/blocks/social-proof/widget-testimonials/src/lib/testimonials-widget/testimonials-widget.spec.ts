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
import { TestimonialsWidget } from '../testimonials-widget/testimonials-widget';

describe(TestimonialsWidget, () => {
  it('says which reviews it shows, because it doesn’t show all of them', async () => {
    mountTestimonials();

    expect(
      await screen.findByText('The newest with 4 stars or more'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('leaves out what people didn’t like when a market wants that', async () => {
    mountTestimonials({
      seed: {
        reviews: [
          reviewMother.build({
            rating: 2,
            text: 'It never arrived',
            status: 'published',
          }),
        ],
      },
    });

    expect(await screen.findByText('Nobody wrote a review yet')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('It never arrived')).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTestimonials({ seed: { reviews: [] } });

    const words = await screen.findByText('Nobody wrote a review yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTestimonials({ seed: { reviews: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody wrote a review yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTestimonials({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['wall', 'single'])('says what matters as “%s”', async (design) => {
    mountTestimonials({ design });

    expect(
      (await screen.findAllByText(reviewMother.list(1)[0].authorName)).length,
    ).toBeGreaterThan(0);
  });

  function mountTestimonials({
    seed = {
      reviews: reviewMother.list(4, { status: 'published', rating: 5 }),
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
    TestBed.createComponent(TestimonialsWidget);
    return repository;
  }
});

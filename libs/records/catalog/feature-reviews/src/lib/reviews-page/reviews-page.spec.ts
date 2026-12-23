import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  reviewMother,
  provideReviewRepositoryFake,
  ReviewRepositoryFake,
} from '@marketplace/entities/review/testing';
import { ReviewsPage } from './reviews-page';

describe(ReviewsPage, () => {
  it('shows what there is', async () => {
    const one = reviewMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideReviewRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ReviewRepositoryFake).setReviews([one]);
    TestBed.createComponent(ReviewsPage);

    expect(
      (await screen.findAllByText(reviewTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});

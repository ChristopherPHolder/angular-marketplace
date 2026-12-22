import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Review, reviewTitle } from '@marketplace/entities/review/model';
import { reviewMother } from '@marketplace/entities/review/testing';
import { ReviewsDigest } from '../reviews-digest/reviews-digest';

describe(ReviewsDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = reviewMother.list(2);
    mountReviewsDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(reviewTitle));
  });

  function mountReviewsDigest(total: number, newest: readonly Review[]) {
    TestBed.createComponent(ReviewsDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});

import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ReviewsLinks } from '../reviews-links/reviews-links';

describe(ReviewsLinks, () => {
  it('leads to the other pages, not to this one', async () => {
    mountReviewsLinks('listing/reviews');

    expect(
      await screen.findByRole('link', { name: 'Write a review' }),
    ).toHaveProperty('pathname', '/wheels/listing/reviews/write-a-review');
    expect(screen.queryByRole('link', { name: 'All reviews' })).toBeNull();
  });

  function mountReviewsLinks(current: string) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([])],
    });
    TestBed.createComponent(ReviewsLinks, {
      bindings: [inputBinding('current', () => current)],
    });
  }
});

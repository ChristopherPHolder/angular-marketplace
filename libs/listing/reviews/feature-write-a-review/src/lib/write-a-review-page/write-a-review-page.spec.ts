import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ReviewRepositoryFake } from '@marketplace/entities/review/testing';
import { provideReviewsFakes } from '@marketplace/listing/reviews/testing';
import { WriteAReviewPage } from '../write-a-review-page/write-a-review-page';

describe(WriteAReviewPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Rating: 5,
      Title: 'Harbour',
      Review: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the review' }),
    );

    expect(
      await screen.findByText(
        'Thank you. It appears as soon as we have read it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ReviewRepositoryFake).getReviews()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the review' }),
    );

    await expect
      .poll(() => document.querySelectorAll('[aria-invalid="true"]').length)
      .toBeGreaterThan(0);
    expect(TestBed.inject(ReviewRepositoryFake).getReviews()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(ReviewRepositoryFake).refuse(503);
    await fillInForm({
      Rating: 5,
      Title: 'Harbour',
      Review: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post the review' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideReviewsFakes({ reviews: [] }), provideRouter([])],
    });
    TestBed.createComponent(WriteAReviewPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});

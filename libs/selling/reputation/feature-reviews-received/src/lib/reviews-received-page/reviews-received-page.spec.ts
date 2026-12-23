import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { provideReputationFakes } from '@marketplace/selling/reputation/testing';
import { ReviewsReceivedPage } from './reviews-received-page';

const review = (id: string, title: string, changes: Partial<Review> = {}) =>
  reviewMother.build({
    id,
    title,
    status: 'published',
    authorName: 'Ada Field',
    answer: undefined,
    ...changes,
  });

describe(ReviewsReceivedPage, () => {
  it('answers with one of the ideas, which knows the name', async () => {
    const fake = await openPage([review('demo:1', 'Broken', { rating: 1 })]);

    await press('Answer “Broken”');
    await press('I’m sorry, Ada. Write to me, and we’ll make it right.');
    await press('Publish the answer');

    await expect
      .poll(() => fake.getReviews())
      .toMatchObject([
        { answer: 'I’m sorry, Ada. Write to me, and we’ll make it right.' },
      ]);
    expect(
      await screen.findByRole('button', {
        name: 'Change the answer to “Broken”',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('starts from the answer that is there', async () => {
    await openPage([review('demo:1', 'Lovely', { answer: 'Thanks!' })]);

    await press('Change the answer to “Lovely”');

    expect(
      await screen.findByLabelText('Your answer to “Lovely”'),
    ).toHaveProperty('value', 'Thanks!');
  });

  it('shows only those without an answer', async () => {
    await openPage(
      [
        review('demo:1', 'Broken'),
        review('demo:2', 'Lovely', { answer: 'Thanks!' }),
      ],
      '?answer=-',
    );

    expect(await screen.findByText('Broken')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Lovely')).toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  async function openPage(reviews: readonly Review[], query = '') {
    TestBed.configureTestingModule({
      providers: [
        provideReputationFakes({ reviews }),
        provideRouter([{ path: '**', component: ReviewsReceivedPage }]),
      ],
    });
    await RouterTestingHarness.create(`/received${query}`);
    return TestBed.inject(ReviewRepositoryFake);
  }
});

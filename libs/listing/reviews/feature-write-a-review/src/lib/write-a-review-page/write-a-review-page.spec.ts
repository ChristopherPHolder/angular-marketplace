import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewsSeed,
  provideReviewsFakes,
} from '@marketplace/listing/reviews/testing';
import { WriteAReviewPage } from './write-a-review-page';

describe(WriteAReviewPage, () => {
  it('asks for what is missing, the first thing first', async () => {
    await openPage('?listingId=demo:3');
    const post = await screen.findByRole('button', { name: 'Post the review' });

    await userEvent.click(post);
    await screen.findByText('Give it one to five stars');
    await userEvent.click(screen.getByRole('radio', { name: 'Good' }));

    await screen.findByText('Say it in a few words first');
    expect(written()).toEqual([]);
  });

  it('sends it with the shop it is about, and says what becomes of it', async () => {
    await openPage('?listingId=demo:3');

    await userEvent.click(await screen.findByRole('radio', { name: 'Good' }));
    await userEvent.type(screen.getByLabelText('In a few words'), 'Light');
    await userEvent.type(
      screen.getByLabelText('What should others know?'),
      'True to size, too.',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Post the review' }),
    );

    await screen.findByText(
      'Thank you. It appears as soon as we have read it.',
    );
    expect(written()).toMatchObject([
      {
        listingId: 'demo:3',
        sellerId: 'demo:9',
        authorId: 'demo:1',
        rating: 4,
        title: 'Light',
        text: 'True to size, too.',
      },
    ]);
  });

  it('changes what somebody wrote before instead of asking twice', async () => {
    await openPage('?listingId=demo:3', { reviews: [mine] });

    const title = await screen.findByLabelText('In a few words');
    expect(title).toHaveProperty('value', 'Too small');
    await userEvent.clear(title);
    await userEvent.type(title, 'Fits after all');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the changes' }),
    );

    await expect
      .poll(written)
      .toMatchObject([{ id: 'demo:5', title: 'Fits after all' }]);
  });

  it('offers what arrived, but not what somebody wrote about', async () => {
    const line = orderMother.build().lines[0];
    await openPage('', {
      reviews: [mine],
      orders: [
        orderMother.build({
          status: 'delivered',
          buyerId: 'demo:1',
          lines: [
            { ...line, listingId: 'demo:3', listingName: 'Comet' },
            { ...line, listingId: 'demo:4', listingName: 'Harbour' },
          ],
        }),
      ],
    });

    const open = await screen.findByRole('link', { name: 'Harbour' });
    expect(open.getAttribute('href')).toBe(
      '/wheels/listing/reviews/write-a-review?listingId=demo:4',
    );
    expect(screen.queryByRole('link', { name: 'Comet' })).toBeNull();
    expect(screen.getByRole('link', { name: /Too small/ })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const mine = reviewMother.build({
    id: 'demo:5',
    status: 'published',
    listingId: 'demo:3',
    authorId: 'demo:1',
    title: 'Too small',
    text: 'Half a size at least.',
  });

  const written = () => TestBed.inject(ReviewRepositoryFake).all();

  async function openPage(query: string, seed: ReviewsSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideReviewsFakes({
          reviews: [],
          listings: [listingMother.build({ id: 'demo:3', sellerId: 'demo:9' })],
          ...seed,
        }),
        provideRouter([{ path: '**', component: WriteAReviewPage }]),
      ],
    });
    await RouterTestingHarness.create(`/write${query}`);
  }
});

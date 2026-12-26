import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Review } from '@marketplace/entities/review/model';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import { provideReviewsFakes } from '@marketplace/listing/reviews/testing';
import { AllReviewsPage } from './all-reviews-page';

describe(AllReviewsPage, () => {
  it('shows what everybody may read, and only what is about this listing', async () => {
    await openPage([
      said('Light'),
      said('Heavy', { listingId: 'demo:2' }),
      said('Secret', { status: 'pending' }),
    ]);

    expect(await titles()).toEqual(['Light']);
    expect(screen.queryByText(/^Waiting for you/)).toBeNull();
  });

  it('shows only those with as many stars as somebody presses', async () => {
    await openPage([
      said('Light', { rating: 5 }),
      said('Heavy', { rating: 2 }),
    ]);

    await userEvent.click(
      await screen.findByRole('link', { name: /^2 stars/ }),
    );
    await expect.poll(titles).toEqual(['Heavy']);
    await userEvent.click(screen.getByRole('button', { name: 'Show all' }));

    await expect.poll(async () => (await titles()).length).toBe(2);
  });

  it('lets people change their own, and doesn’t ask whether it helped them', async () => {
    await openPage([said('Mine', { authorId: 'demo:1' })]);

    const change = await screen.findByRole('link', { name: 'Change it' });
    expect(change.getAttribute('href')).toBe(
      '/wheels/listing/reviews/write-a-review?listingId=demo:1',
    );
    expect(screen.queryByRole('button', { name: /helped/ })).toBeNull();
  });

  it('gives staff what nobody read yet, until they publish it', async () => {
    await openPage(
      [said('Fresh', { status: 'pending' })],
      ['operations.moderation.manage'],
    );
    const waiting = (
      await screen.findByRole('heading', { name: 'Waiting for you: 1' })
    ).closest('section') as HTMLElement;

    await userEvent.click(
      within(waiting).getByRole('button', { name: 'Publish' }),
    );

    await expect.poll(() => screen.queryByText(/^Waiting for you/)).toBeNull();
    expect(TestBed.inject(ReviewRepositoryFake).all()).toMatchObject([
      { title: 'Fresh', status: 'published' },
    ]);
  });

  const said = (title: string, changes: Partial<Review> = {}) =>
    reviewMother.build({
      id: `demo:${title}`,
      title,
      status: 'published',
      listingId: 'demo:1',
      authorId: 'demo:7',
      ...changes,
    });

  const titles = async () =>
    (await screen.findAllByRole('heading', { level: 3 })).map(
      ({ textContent }) => textContent,
    );

  async function openPage(
    reviews: readonly Review[],
    permissions: readonly string[] = [],
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideReviewsFakes({ reviews, permissions }),
        provideRouter([{ path: '**', component: AllReviewsPage }]),
      ],
    });
    await RouterTestingHarness.create('/reviews?listingId=demo:1');
  }
});

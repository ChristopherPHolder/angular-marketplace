import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { reviewMother } from '@marketplace/entities/review/testing';
import { provideReviewsFakes } from '@marketplace/listing/reviews/testing';
import { RatingSummaryWidget } from '../rating-summary-widget/rating-summary-widget';

describe(RatingSummaryWidget, () => {
  it('counts how many gave how many stars', async () => {
    mountRatingSummary({ design: 'breakdown' });

    const rows = await screen.findAllByRole('listitem');
    expect(rows.map((row) => row.textContent?.trim())).toEqual([
      '5 1',
      '4 1',
      '3 0',
      '2 1',
      '1 0',
    ]);
  });

  it('says the average with one digit', async () => {
    mountRatingSummary({ design: 'stars' });

    expect(await screen.findByText('3.7')).toBeInstanceOf(HTMLElement);
  });

  it.each(['stars', 'breakdown'])(
    'says what matters as “%s”',
    async (design) => {
      mountRatingSummary({ design });

      expect((await screen.findAllByText('3 reviews')).length).toBeGreaterThan(
        0,
      );
    },
  );

  function mountRatingSummary(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewsFakes({
          reviews: [
            reviewMother.build({
              id: 'demo:1',
              status: 'published',
              rating: 5,
              text: 'Great quality, and well packed.',
            }),
            reviewMother.build({
              id: 'demo:2',
              status: 'published',
              rating: 4,
              text: 'Good quality for the price.',
            }),
            reviewMother.build({
              id: 'demo:3',
              status: 'published',
              rating: 2,
              text: 'The parcel took three weeks.',
            }),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(RatingSummaryWidget);
  }
});

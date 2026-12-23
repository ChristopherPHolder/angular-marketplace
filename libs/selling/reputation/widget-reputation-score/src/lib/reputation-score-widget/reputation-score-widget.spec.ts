import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { reviewMother } from '@marketplace/entities/review/testing';
import { provideReputationFakes } from '@marketplace/selling/reputation/testing';
import { ReputationScoreOptions } from '../reputation-score-options';
import { ReputationScoreWidget } from './reputation-score-widget';

describe(ReputationScoreWidget, () => {
  it('says how far it is to the goal of this market', async () => {
    mount([4, 4], { goal: 4.2 });

    const meter = await screen.findByRole('meter', {
      name: 'On the way to 4.2',
    });

    expect(meter.getAttribute('aria-valuetext')).toBe(
      'Five-star reviews to go: 1',
    );
  });

  it('counts who waits for an answer', async () => {
    mount([5, 5, 5]);

    const link = await screen.findByRole('link', {
      name: 'Waiting for your answer: 3',
    });

    expect(link.getAttribute('href')).toContain('answer=-');
    expect(screen.queryByRole('meter')).toBeNull();
  });

  it('is there before the first review', async () => {
    mount([]);

    expect(
      await screen.findByText('Nobody has reviewed you yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mount(
    ratings: readonly number[],
    options: Partial<ReputationScoreOptions> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideReputationFakes({
          reviews: ratings.map((rating, index) =>
            reviewMother.build({
              id: `demo:${index + 1}`,
              rating,
              status: 'published',
              answer: undefined,
            }),
          ),
        }),
        provideRouter([]),
        provideWidget({ options }),
      ],
    });
    TestBed.createComponent(ReputationScoreWidget);
  }
});

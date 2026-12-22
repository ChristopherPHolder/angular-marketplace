import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  ReviewsSeed,
  provideReviewsFakes,
} from '@marketplace/listing/reviews/testing';
import { RatingSummaryOptions } from '../rating-summary-options';
import { RatingSummarySettings } from '../rating-summary-settings/rating-summary-settings';
import { RatingSummaryWidget } from '../rating-summary-widget/rating-summary-widget';

describe(RatingSummaryWidget, () => {
  it('counts how many gave how many stars', async () => {
    mountRatingSummary({ design: 'breakdown' });

    const rows = await screen.findAllByRole('listitem');
    expect(rows.map((row) => row.lastElementChild?.textContent)).toEqual([
      '1',
      '1',
      '0',
      '1',
      '0',
    ]);
  });

  it('says the average with one digit', async () => {
    mountRatingSummary({ design: 'stars' });

    expect(await screen.findByText('3.7')).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountRatingSummary({ seed: { reviews: [] } });

    const words = await screen.findByText('Nobody has reviewed this yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRatingSummary({
      seed: { reviews: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nobody has reviewed this yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRatingSummary({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountRatingSummary({
    seed = {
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
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReviewsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RatingSummaryWidget);
    return repository;
  }

  function mountSettings(options: Partial<RatingSummaryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<RatingSummaryOptions>) => void>();
    TestBed.createComponent(RatingSummarySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});

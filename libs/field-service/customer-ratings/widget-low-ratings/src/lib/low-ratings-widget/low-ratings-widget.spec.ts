import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReviewRepositoryFake,
  reviewMother,
} from '@marketplace/entities/review/testing';
import {
  CustomerRatingsSeed,
  provideCustomerRatingsFakes,
} from '@marketplace/field-service/customer-ratings/testing';
import { LowRatingsWidget } from '../low-ratings-widget/low-ratings-widget';

describe(LowRatingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLowRatings({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(reviewMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLowRatings({ label: 'In a tab' });

    await screen.findAllByText(reviewMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Low ratings' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLowRatings({ seed: { reviews: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No rating is low');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLowRatings({ seed: { reviews: [] } });

    const words = await screen.findByText('No rating is low');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLowRatings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLowRatings();

    expect(
      (await screen.findAllByText(reviewMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountLowRatings({
    seed = {
      reviews: reviewMother.list(4, { status: 'published', rating: 4 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CustomerRatingsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCustomerRatingsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LowRatingsWidget);
    return repository;
  }
});

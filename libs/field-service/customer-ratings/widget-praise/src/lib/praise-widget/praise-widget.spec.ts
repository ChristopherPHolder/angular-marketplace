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
import { PraiseWidget } from '../praise-widget/praise-widget';

describe(PraiseWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPraise({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(reviewMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPraise({ label: 'In a tab' });

    await screen.findAllByText(reviewMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Praise' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPraise({ seed: { reviews: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No praise yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPraise({ seed: { reviews: [] } });

    const words = await screen.findByText('No praise yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPraise({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPraise();

    expect(
      (await screen.findAllByText(reviewMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountPraise({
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
    TestBed.createComponent(PraiseWidget);
    return repository;
  }
});

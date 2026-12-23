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
  ReviewIntegritySeed,
  provideReviewIntegrityFakes,
} from '@marketplace/trust-safety/review-integrity/testing';
import { IncentivisedShareWidget } from '../incentivised-share-widget/incentivised-share-widget';

describe(IncentivisedShareWidget, () => {
  it('adds up what counts', async () => {
    mountIncentivisedShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountIncentivisedShare({
      seed: { reviews: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No reviews yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountIncentivisedShare({ seed: { reviews: [] } });

    const words = await screen.findByText('No reviews yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountIncentivisedShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountIncentivisedShare({
    seed = { reviews: reviewMother.list(4, { status: 'published' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReviewIntegritySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReviewIntegrityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReviewRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(IncentivisedShareWidget);
    return repository;
  }
});

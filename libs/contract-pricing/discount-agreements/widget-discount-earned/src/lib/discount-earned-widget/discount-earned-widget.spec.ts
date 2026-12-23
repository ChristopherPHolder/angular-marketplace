import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  DiscountAgreementsSeed,
  provideDiscountAgreementsFakes,
} from '@marketplace/contract-pricing/discount-agreements/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { DiscountEarnedWidget } from '../discount-earned-widget/discount-earned-widget';

describe(DiscountEarnedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountDiscountEarned();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountDiscountEarned({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountDiscountEarned({
      seed: { promotions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No discount is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDiscountEarned({ seed: { promotions: [] } });

    const words = await screen.findByText('No discount is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDiscountEarned({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDiscountEarned({
    seed = { promotions: promotionMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DiscountAgreementsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDiscountAgreementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DiscountEarnedWidget);
    return repository;
  }
});

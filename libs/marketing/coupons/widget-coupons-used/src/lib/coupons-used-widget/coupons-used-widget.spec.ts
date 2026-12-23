import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import {
  CouponsSeed,
  provideCouponsFakes,
} from '@marketplace/marketing/coupons/testing';
import { CouponsUsedWidget } from '../coupons-used-widget/coupons-used-widget';

describe(CouponsUsedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCouponsUsed({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(promotionMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCouponsUsed({ label: 'In a tab' });

    await screen.findAllByText(promotionMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Coupons' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCouponsUsed({
      seed: { promotions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No coupon runs right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCouponsUsed({ seed: { promotions: [] } });

    const words = await screen.findByText('No coupon runs right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCouponsUsed({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCouponsUsed();

    expect(
      (await screen.findAllByText(promotionMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCouponsUsed({
    seed = { promotions: promotionMother.list(4, { status: 'active' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CouponsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCouponsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CouponsUsedWidget);
    return repository;
  }
});

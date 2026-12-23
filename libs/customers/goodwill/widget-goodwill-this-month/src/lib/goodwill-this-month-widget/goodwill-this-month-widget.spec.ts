import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoodwillSeed,
  provideGoodwillFakes,
} from '@marketplace/customers/goodwill/testing';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { GoodwillThisMonthWidget } from '../goodwill-this-month-widget/goodwill-this-month-widget';

const promotionsInTest = (
  [
    'amount',
    'amount',
    'amount',
    'free-delivery',
    'free-delivery',
    'reward',
  ] as const
).map((kind, index) =>
  promotionMother.build({ id: `demo:${index + 1}`, kind }),
);

describe(GoodwillThisMonthWidget, () => {
  it('starts with the largest', async () => {
    mountGoodwillThisMonth();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Money off');
  });

  it('disappears when there is nothing to show', async () => {
    mountGoodwillThisMonth({
      seed: { promotions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was given away');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountGoodwillThisMonth({ seed: { promotions: [] } });

    const words = await screen.findByText('Nothing was given away');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGoodwillThisMonth({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountGoodwillThisMonth({
    seed = { promotions: promotionsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GoodwillSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGoodwillFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PromotionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GoodwillThisMonthWidget);
    return repository;
  }
});

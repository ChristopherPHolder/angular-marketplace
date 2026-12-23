import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/purchasing/today/testing';
import { OpenPurchaseOrdersWidget } from '../open-purchase-orders-widget/open-purchase-orders-widget';

describe(OpenPurchaseOrdersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenPurchaseOrders({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(purchaseOrderMother.list(4).map((one) => one.number)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenPurchaseOrders({ label: 'In a tab' });

    await screen.findAllByText(purchaseOrderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Open purchase orders' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenPurchaseOrders({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on order');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenPurchaseOrders({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('Nothing is on order');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenPurchaseOrders({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['table', 'detailed-rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountOpenPurchaseOrders({ design });

      expect(
        (await screen.findAllByText(purchaseOrderMother.list(1)[0].number))
          .length,
      ).toBeGreaterThan(0);
    },
  );

  function mountOpenPurchaseOrders({
    seed = {
      purchaseOrders: purchaseOrderMother.list(4, {
        status: 'ordered',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenPurchaseOrdersWidget);
    return repository;
  }
});

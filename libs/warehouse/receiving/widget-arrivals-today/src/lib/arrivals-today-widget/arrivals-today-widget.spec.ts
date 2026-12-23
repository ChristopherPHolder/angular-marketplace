import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  ReceivingSeed,
  provideReceivingFakes,
} from '@marketplace/warehouse/receiving/testing';
import { ArrivalsTodayWidget } from '../arrivals-today-widget/arrivals-today-widget';

describe(ArrivalsTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountArrivalsToday({ options: { count: 2 } });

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
    mountArrivalsToday({ label: 'In a tab' });

    await screen.findAllByText(purchaseOrderMother.list(1)[0].number);
    expect(screen.queryByRole('heading', { name: 'Arriving next' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountArrivalsToday({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No deliveries are expected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountArrivalsToday({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('No deliveries are expected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountArrivalsToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['compact-rows', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountArrivalsToday({ design });

      expect(
        (await screen.findAllByText(purchaseOrderMother.list(1)[0].number))
          .length,
      ).toBeGreaterThan(0);
    },
  );

  function mountArrivalsToday({
    seed = {
      purchaseOrders: purchaseOrderMother.list(4, {
        status: 'ordered',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReceivingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReceivingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ArrivalsTodayWidget);
    return repository;
  }
});

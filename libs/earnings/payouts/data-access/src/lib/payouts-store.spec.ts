import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { PayoutsStore } from './payouts-store';

describe(PayoutsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(payoutMother.build({ status: 'scheduled' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(payoutMother.build({ status: 'sent' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, payoutFake } = createStore();
    const payout = payoutMother.build({ status: 'scheduled' });
    payoutFake.setPayouts([payout]);

    await expect(store.move(payout, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(payoutFake.getPayouts()).toMatchObject([{ status: 'cancelled' }]);
  });

  it('loads again when it hears something', async () => {
    const { store, payoutFake } = createStore();
    payoutFake.setPayouts(payoutMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    payoutFake.setPayouts(payoutMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'payout.sent',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/earnings/payouts/payout-account';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('payout-account'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('payout-account', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePayoutRepositoryFake(),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PayoutsStore),
      api: TestBed.inject(ApiClientFake),
      payoutFake: TestBed.inject(PayoutRepositoryFake),
    };
  }
});

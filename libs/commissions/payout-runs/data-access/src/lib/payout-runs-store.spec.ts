import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { PayoutRunsStore } from './payout-runs-store';

describe(PayoutRunsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(payoutMother.build({ status: 'scheduled' })),
    ).toContainEqual({ value: 'sent', label: 'Mark as sent' });
    expect(store.steps(payoutMother.build({ status: 'sent' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, payoutFake } = createStore();
    const payout = payoutMother.build({ status: 'scheduled' });
    payoutFake.setPayouts([payout]);

    await expect(store.move(payout, 'sent')).resolves.toMatchObject({
      status: 'sent',
    });

    expect(payoutFake.getPayouts()).toMatchObject([{ status: 'sent' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'schedule-a-payout-run',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'commissions/payout-runs/schedule-a-payout-run',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        providePayoutRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PayoutRunsStore),
      api: TestBed.inject(ApiClientFake),
      payoutFake: TestBed.inject(PayoutRepositoryFake),
    };
  }
});

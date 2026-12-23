import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideGoalRepositoryFake } from '@marketplace/entities/goal/testing';
import {
  PayoutRepositoryFake,
  payoutMother,
  providePayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { IncentivesStore } from './incentives-store';

describe(IncentivesStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(payoutMother.build({ status: 'scheduled' })),
    ).toContainEqual({ value: 'held', label: 'undefined' });
    expect(store.steps(payoutMother.build({ status: 'sent' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, payoutFake } = createStore();
    const payout = payoutMother.build({ status: 'scheduled' });
    payoutFake.setPayouts([payout]);

    await expect(store.move(payout, 'held')).resolves.toMatchObject({
      status: 'held',
    });

    expect(payoutFake.getPayouts()).toMatchObject([{ status: 'held' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'create-an-incentive-plan',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'quoting/incentives/create-an-incentive-plan',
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
        provideGoalRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(IncentivesStore),
      api: TestBed.inject(ApiClientFake),
      payoutFake: TestBed.inject(PayoutRepositoryFake),
    };
  }
});

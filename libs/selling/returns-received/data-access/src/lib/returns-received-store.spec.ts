import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { ReturnsReceivedStore } from './returns-received-store';

describe(ReturnsReceivedStore, () => {
  it('lets the server do all of it in one step', async () => {
    const { store, api } = createStore();
    const claim = claimMother.build({ id: 'demo:5' });
    api.onPost(
      'markets/wheels/areas/selling/returns/demo%3A5/decision',
      () => ({
        ...claim,
        status: 'decided',
      }),
    );

    const decided = await store.answer(claim, { kind: 'refund', words: 'Yes' });

    expect(decided.status).toBe('decided');
  });

  it('loads again when a buyer wants to send something back', async () => {
    const { store, claims } = createStore();
    claims.setClaims([claimMother.build()]);
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    claims.setClaims(claimMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'return.requested',
      text: 'A buyer wants to send something back',
    });

    expect(page.value()?.total).toBe(1);
    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', name: 'Wheels' }),
        provideApiClientFake(),
        provideClaimRepositoryFake(),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReturnsReceivedStore),
      api: TestBed.inject(ApiClientFake),
      claims: TestBed.inject(ClaimRepositoryFake),
    };
  }
});

import { TestBed } from '@angular/core/testing';
import { RecordHistoriesFake } from '@marketplace/core/activity/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideDisputesFakes } from '@marketplace/operations/disputes/testing';
import { DISPUTE_RULES_DEFAULTS } from '@marketplace/operations/disputes/util';
import { DisputesStore } from './disputes-store';

const CLAIM = claimMother.build({
  id: 'demo:1',
  orderId: 'demo:7',
  status: 'waiting-for-seller',
  reason: 'not-arrived',
  amount: { amount: 80, currency: 'EUR' },
});

describe(DisputesStore, () => {
  it('puts together what we know', async () => {
    const { store, histories } = createStore();
    await histories.say({ entities: 'claims', id: CLAIM.id }, 'I sent it.');

    const file = TestBed.runInInjectionContext(() => store.file(() => CLAIM));

    await expect
      .poll(() => file.value())
      .toMatchObject({
        order: { id: 'demo:7' },
        said: [{ text: 'I sent it.' }],
      });
    expect(file.value()?.facts.map(({ id }) => id)).toContain('parcel');
  });

  it('asks one side, and gives them time to answer', async () => {
    const { store, claims, histories } = createStore();

    await store.ask(CLAIM, 'buyer', 'Can you send a picture?');

    const [asked] = claims.getClaims();
    expect(asked.status).toBe('waiting-for-buyer');
    expect(Date.parse(asked.answerBy)).toBeGreaterThan(Date.now());
    await expect(
      histories.of({ entities: 'claims', id: CLAIM.id }),
    ).resolves.toMatchObject([{ text: 'Can you send a picture?' }]);
  });

  it('leaves the decision to the server', async () => {
    const { store, claims } = createStore();

    await store.decide(CLAIM, { outcome: 'buyer', words: 'All of it.' });

    expect(claims.getClaims()).toMatchObject([
      { status: 'decided', decision: 'All of it.' },
    ]);
  });

  it('keeps the rules of the market', async () => {
    const { store } = createStore();
    const rules = { ...DISPUTE_RULES_DEFAULTS, smallAmount: 5 };

    await expect(store.saveRules(rules)).resolves.toEqual(rules);
  });

  function createStore(claims: readonly Claim[] = [CLAIM]) {
    TestBed.configureTestingModule({
      providers: [
        provideDisputesFakes({
          claims,
          orders: [orderMother.build({ id: 'demo:7' })],
        }),
      ],
    });
    return {
      store: TestBed.inject(DisputesStore),
      claims: TestBed.inject(ClaimRepositoryFake),
      histories: TestBed.inject(RecordHistoriesFake),
    };
  }
});

import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { FraudPaymentsStore } from './fraud-payments-store';

describe(FraudPaymentsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, abuseReportFake } = createStore();
    abuseReportFake.setAbuseReports(abuseReportMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(abuseReportMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'investigating', label: 'Look into it' });
    expect(
      store.steps(abuseReportMother.build({ status: 'action-taken' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, abuseReportFake } = createStore();
    const abuseReport = abuseReportMother.build({ status: 'open' });
    abuseReportFake.setAbuseReports([abuseReport]);

    await expect(
      store.move(abuseReport, 'investigating'),
    ).resolves.toMatchObject({ status: 'investigating' });

    expect(abuseReportFake.getAbuseReports()).toMatchObject([
      { status: 'investigating' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('review-a-payment', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'treasury/fraud-payments/review-a-payment',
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
        provideAbuseReportRepositoryFake(),
        providePaymentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FraudPaymentsStore),
      api: TestBed.inject(ApiClientFake),
      abuseReportFake: TestBed.inject(AbuseReportRepositoryFake),
    };
  }
});

import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { provideClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import { FraudScreeningStore } from './fraud-screening-store';

describe(FraudScreeningStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, abuseReportFake } = createStore();
    abuseReportFake.setAbuseReports(abuseReportMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.abuseReports(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.abuseReports(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAbuseReportRepositoryFake(),
        provideClaimRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FraudScreeningStore),
      abuseReportFake: TestBed.inject(AbuseReportRepositoryFake),
    };
  }
});

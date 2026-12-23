import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBusinessRuleRepositoryFake } from '@marketplace/entities/business-rule/testing';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { DecisionLogStore } from './decision-log-store';

describe(DecisionLogStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, reportFake } = createStore();
    reportFake.setReports(reportMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.reports(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.reports(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideReportRepositoryFake(),
        provideBusinessRuleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DecisionLogStore),
      reportFake: TestBed.inject(ReportRepositoryFake),
    };
  }
});

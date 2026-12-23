import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { AbuseReportsStore } from './abuse-reports-store';

describe(AbuseReportsStore, () => {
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
    ).toContainEqual({ value: 'dismissed', label: 'Dismiss', isFinal: true });
    expect(
      store.steps(abuseReportMother.build({ status: 'action-taken' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, abuseReportFake } = createStore();
    const abuseReport = abuseReportMother.build({ status: 'open' });
    abuseReportFake.setAbuseReports([abuseReport]);

    await expect(store.move(abuseReport, 'dismissed')).resolves.toMatchObject({
      status: 'dismissed',
    });

    expect(abuseReportFake.getAbuseReports()).toMatchObject([
      { status: 'dismissed' },
    ]);
  });

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.report(abuseReportMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'listing.reported' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAbuseReportRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AbuseReportsStore),
      abuseReportFake: TestBed.inject(AbuseReportRepositoryFake),
    };
  }
});

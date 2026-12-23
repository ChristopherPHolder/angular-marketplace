import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { provideLiveShowRepositoryFake } from '@marketplace/entities/live-show/testing';
import { ModerationStore } from './moderation-store';

describe(ModerationStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLiveShowRepositoryFake(),
        provideAbuseReportRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ModerationStore),
      abuseReportFake: TestBed.inject(AbuseReportRepositoryFake),
    };
  }
});

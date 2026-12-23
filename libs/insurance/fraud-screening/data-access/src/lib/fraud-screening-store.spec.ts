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
import { provideClaimRepositoryFake } from '@marketplace/entities/claim/testing';
import { FraudScreeningStore } from './fraud-screening-store';

describe(FraudScreeningStore, () => {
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

    await store.send(
      'investigate-a-claim',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'insurance/fraud-screening/investigate-a-claim',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/insurance/fraud-screening/tune-a-signal';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('tune-a-signal'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('tune-a-signal', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideAbuseReportRepositoryFake(),
        provideClaimRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FraudScreeningStore),
      api: TestBed.inject(ApiClientFake),
      abuseReportFake: TestBed.inject(AbuseReportRepositoryFake),
    };
  }
});

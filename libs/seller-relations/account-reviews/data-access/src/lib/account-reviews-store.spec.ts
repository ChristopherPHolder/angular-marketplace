import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { provideSellerRepositoryFake } from '@marketplace/entities/seller/testing';
import { AccountReviewsStore } from './account-reviews-store';

describe(AccountReviewsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, reportFake } = createStore();
    reportFake.setReports(reportMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(reportMother.build({ status: 'draft' }))).toContainEqual(
      { value: 'published', label: 'Publish' },
    );
    expect(store.steps(reportMother.build({ status: 'archived' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, reportFake } = createStore();
    const report = reportMother.build({ status: 'draft' });
    reportFake.setReports([report]);

    await expect(store.move(report, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(reportFake.getReports()).toMatchObject([{ status: 'published' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'plan-a-business-review',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/account-reviews/plan-a-business-review',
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
        provideReportRepositoryFake(),
        provideSellerRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AccountReviewsStore),
      api: TestBed.inject(ApiClientFake),
      reportFake: TestBed.inject(ReportRepositoryFake),
    };
  }
});

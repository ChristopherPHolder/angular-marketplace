import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCampaignRepositoryFake } from '@marketplace/entities/campaign/testing';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { RecruitmentStore } from './recruitment-store';

describe(RecruitmentStore, () => {
  it('lists again after something was removed', async () => {
    const { store, companyFake } = createStore();
    companyFake.setCompanies(companyMother.list(3));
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
      store.steps(companyMother.build({ status: 'prospect' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(companyMother.build({ status: 'ended' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, companyFake } = createStore();
    const company = companyMother.build({ status: 'prospect' });
    companyFake.setCompanies([company]);

    await expect(store.move(company, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(companyFake.getCompanies()).toMatchObject([{ status: 'active' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'send-an-invitation-batch',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/recruitment/send-an-invitation-batch',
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
        provideCompanyRepositoryFake(),
        provideCampaignRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RecruitmentStore),
      api: TestBed.inject(ApiClientFake),
      companyFake: TestBed.inject(CompanyRepositoryFake),
    };
  }
});

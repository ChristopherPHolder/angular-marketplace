import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { userMother } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { Companies } from './companies';
import { provideSession } from './provide-session';

describe(Companies, () => {
  it('changes what somebody may do together with the company', async () => {
    const { companies } = createCompanies();

    await companies.actFor('demo:2');

    expect(TestBed.inject(Session).user()).toMatchObject({
      organization: 'North Quay',
    });
  });

  it('opens a shop, and acts for it', async () => {
    const { api, companies } = createCompanies();
    api.onPost('markets/wheels/areas/selling/shops', { id: 'demo:2' });

    await companies.open('wheels', { name: 'North Quay', kind: 'private' });

    expect(TestBed.inject(Session).user()).toMatchObject({
      organization: 'North Quay',
    });
  });

  function createCompanies() {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideSession()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onPut(
      'session/companies/current',
      userMother.buyer({ organization: 'North Quay' }),
    );
    return { api, companies: TestBed.inject(Companies) };
  }
});

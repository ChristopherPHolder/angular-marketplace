import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSession } from '@marketplace/core/session/data-access';
import { userMother } from '@marketplace/core/session/testing';
import { Session } from '@marketplace/core/session/util';
import { Companies } from './companies';

describe(Companies, () => {
  it('changes what somebody may do together with the company', async () => {
    TestBed.configureTestingModule({
      providers: [provideApiClientFake(), provideSession()],
    });
    const path = 'session/companies/current';
    TestBed.inject(ApiClientFake).onPut(
      path,
      userMother.buyer({ organization: 'North Quay' }),
    );

    await TestBed.inject(Companies).actFor('demo:2');

    expect(TestBed.inject(Session).user()).toMatchObject({
      organization: 'North Quay',
    });
  });
});

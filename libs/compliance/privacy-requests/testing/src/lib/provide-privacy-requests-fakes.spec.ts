import { TestBed } from '@angular/core/testing';
import { PrivacyRequestsStore } from '@marketplace/compliance/privacy-requests/data-access';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { providePrivacyRequestsFakes } from './provide-privacy-requests-fakes';

describe(providePrivacyRequestsFakes, () => {
  it('starts with a few cases', async () => {
    TestBed.configureTestingModule({
      providers: [providePrivacyRequestsFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PrivacyRequestsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePrivacyRequestsFakes({
          cases: [caseMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CaseRepositoryFake).getCases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [providePrivacyRequestsFakes()],
    });
    TestBed.inject(CaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

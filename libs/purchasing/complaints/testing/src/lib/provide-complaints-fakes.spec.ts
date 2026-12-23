import { TestBed } from '@angular/core/testing';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { ComplaintsStore } from '@marketplace/purchasing/complaints/data-access';
import { provideComplaintsFakes } from './provide-complaints-fakes';

describe(provideComplaintsFakes, () => {
  it('starts with a few cases', async () => {
    TestBed.configureTestingModule({ providers: [provideComplaintsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ComplaintsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideComplaintsFakes({ cases: [caseMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(CaseRepositoryFake).getCases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideComplaintsFakes()] });
    TestBed.inject(CaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { provideCasesFakes } from './provide-cases-fakes';

describe(provideCasesFakes, () => {
  it('starts with a few cases', async () => {
    TestBed.configureTestingModule({ providers: [provideCasesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CasesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCasesFakes({ cases: [caseMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(CaseRepositoryFake).getCases()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCasesFakes()] });
    TestBed.inject(CaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

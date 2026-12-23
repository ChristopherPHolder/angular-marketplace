import { TestBed } from '@angular/core/testing';
import { DataIncidentsStore } from '@marketplace/compliance/data-incidents/data-access';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import { provideDataIncidentsFakes } from './provide-data-incidents-fakes';

describe(provideDataIncidentsFakes, () => {
  it('starts with a few cases', async () => {
    TestBed.configureTestingModule({
      providers: [provideDataIncidentsFakes()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DataIncidentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDataIncidentsFakes({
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
      providers: [provideDataIncidentsFakes()],
    });
    TestBed.inject(CaseRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CaseRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

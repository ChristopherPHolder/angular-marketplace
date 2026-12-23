import { TestBed } from '@angular/core/testing';
import { AbsenceRepository } from '@marketplace/entities/absence/data-access';
import {
  AbsenceRepositoryFake,
  absenceMother,
} from '@marketplace/entities/absence/testing';
import { AbsencesStore } from '@marketplace/staff/absences/data-access';
import { provideAbsencesFakes } from './provide-absences-fakes';

describe(provideAbsencesFakes, () => {
  it('starts with a few absences', async () => {
    TestBed.configureTestingModule({ providers: [provideAbsencesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AbsencesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAbsencesFakes({
          absences: [absenceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(AbsenceRepositoryFake).getAbsences()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAbsencesFakes()] });
    TestBed.inject(AbsenceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AbsenceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

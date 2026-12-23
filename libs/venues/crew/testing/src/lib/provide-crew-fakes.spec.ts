import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { CrewStore } from '@marketplace/venues/crew/data-access';
import { provideCrewFakes } from './provide-crew-fakes';

describe(provideCrewFakes, () => {
  it('starts with a few shifts', async () => {
    TestBed.configureTestingModule({
      providers: [provideCrewFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CrewStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCrewFakes({ shifts: [shiftMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ShiftRepositoryFake).getShifts()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCrewFakes()] });
    TestBed.inject(ShiftRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShiftRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

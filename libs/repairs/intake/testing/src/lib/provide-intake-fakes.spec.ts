import { TestBed } from '@angular/core/testing';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import { provideIntakeFakes } from './provide-intake-fakes';

describe(provideIntakeFakes, () => {
  it('starts with a few repairs', async () => {
    TestBed.configureTestingModule({ providers: [provideIntakeFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(IntakeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideIntakeFakes({ repairs: [repairMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(RepairRepositoryFake).getRepairs()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideIntakeFakes()] });
    TestBed.inject(RepairRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RepairRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

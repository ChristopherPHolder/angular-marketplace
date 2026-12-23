import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { RecyclingStore } from '@marketplace/repairs/recycling/data-access';
import { provideRecyclingFakes } from './provide-recycling-fakes';

describe(provideRecyclingFakes, () => {
  it('starts with a few repairs', async () => {
    TestBed.configureTestingModule({
      providers: [provideRecyclingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RecyclingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRecyclingFakes({
          repairs: [repairMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RepairRepositoryFake).getRepairs()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRecyclingFakes()] });
    TestBed.inject(RepairRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RepairRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { GradingStore } from '@marketplace/repairs/grading/data-access';
import { provideGradingFakes } from './provide-grading-fakes';

describe(provideGradingFakes, () => {
  it('starts with a few repairs', async () => {
    TestBed.configureTestingModule({
      providers: [provideGradingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(GradingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideGradingFakes({
          repairs: [repairMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RepairRepositoryFake).getRepairs()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideGradingFakes()] });
    TestBed.inject(RepairRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RepairRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import { provideHomeFakes } from './provide-home-fakes';

describe(provideHomeFakes, () => {
  it('starts with a few requisitions', async () => {
    TestBed.configureTestingModule({
      providers: [provideHomeFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(HomeStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes({
          requisitions: [requisitionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(RequisitionRepositoryFake).getRequisitions(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideHomeFakes()] });
    TestBed.inject(RequisitionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RequisitionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

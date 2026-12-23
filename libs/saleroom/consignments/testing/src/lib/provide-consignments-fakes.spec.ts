import { TestBed } from '@angular/core/testing';
import { ConsignmentRepository } from '@marketplace/entities/consignment/data-access';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
} from '@marketplace/entities/consignment/testing';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import { provideConsignmentsFakes } from './provide-consignments-fakes';

describe(provideConsignmentsFakes, () => {
  it('starts with a few consignments', async () => {
    TestBed.configureTestingModule({ providers: [provideConsignmentsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ConsignmentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideConsignmentsFakes({
          consignments: [consignmentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ConsignmentRepositoryFake).getConsignments(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideConsignmentsFakes()] });
    TestBed.inject(ConsignmentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ConsignmentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

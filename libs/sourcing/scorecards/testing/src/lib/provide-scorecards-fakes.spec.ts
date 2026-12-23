import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';
import { provideScorecardsFakes } from './provide-scorecards-fakes';

describe(provideScorecardsFakes, () => {
  it('starts with a few suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideScorecardsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ScorecardsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideScorecardsFakes({
          suppliers: [supplierMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SupplierRepositoryFake).getSuppliers()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideScorecardsFakes()] });
    TestBed.inject(SupplierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SupplierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

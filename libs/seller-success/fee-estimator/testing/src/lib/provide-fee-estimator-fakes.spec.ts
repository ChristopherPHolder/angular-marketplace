import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { FeeEstimatorStore } from '@marketplace/seller-success/fee-estimator/data-access';
import { provideFeeEstimatorFakes } from './provide-fee-estimator-fakes';

describe(provideFeeEstimatorFakes, () => {
  it('starts with a few categories', async () => {
    TestBed.configureTestingModule({
      providers: [provideFeeEstimatorFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(FeeEstimatorStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideFeeEstimatorFakes({
          categories: [categoryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CategoryRepositoryFake).getCategories(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideFeeEstimatorFakes()] });
    TestBed.inject(CategoryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CategoryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

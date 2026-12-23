import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { RentalRepository } from '@marketplace/entities/rental/data-access';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import { provideAssetReturnsFakes } from './provide-asset-returns-fakes';

describe(provideAssetReturnsFakes, () => {
  it('starts with a few rentals', async () => {
    TestBed.configureTestingModule({
      providers: [provideAssetReturnsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AssetReturnsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAssetReturnsFakes({
          rentals: [rentalMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(RentalRepositoryFake).getRentals()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAssetReturnsFakes()] });
    TestBed.inject(RentalRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RentalRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

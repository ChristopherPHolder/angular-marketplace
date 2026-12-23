import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AssetRepository } from '@marketplace/entities/asset/data-access';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import { provideKeysAndBadgesFakes } from './provide-keys-and-badges-fakes';

describe(provideKeysAndBadgesFakes, () => {
  it('starts with a few things to lend', async () => {
    TestBed.configureTestingModule({
      providers: [provideKeysAndBadgesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(KeysAndBadgesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideKeysAndBadgesFakes({
          assets: [assetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(AssetRepositoryFake).getAssets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideKeysAndBadgesFakes()],
    });
    TestBed.inject(AssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

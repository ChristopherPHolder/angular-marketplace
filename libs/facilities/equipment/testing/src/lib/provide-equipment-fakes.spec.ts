import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AssetRepository } from '@marketplace/entities/asset/data-access';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import { EquipmentStore } from '@marketplace/facilities/equipment/data-access';
import { provideEquipmentFakes } from './provide-equipment-fakes';

describe(provideEquipmentFakes, () => {
  it('starts with a few things to lend', async () => {
    TestBed.configureTestingModule({
      providers: [provideEquipmentFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EquipmentStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEquipmentFakes({
          assets: [assetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(AssetRepositoryFake).getAssets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEquipmentFakes()] });
    TestBed.inject(AssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

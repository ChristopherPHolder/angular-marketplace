import { TestBed } from '@angular/core/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { SellerAdminStore } from '@marketplace/operations/seller-admin/data-access';
import { provideSellerAdminFakes } from './provide-seller-admin-fakes';

describe(provideSellerAdminFakes, () => {
  it('starts with a few sellers', async () => {
    TestBed.configureTestingModule({ providers: [provideSellerAdminFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SellerAdminStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSellerAdminFakes({
          sellers: [sellerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SellerRepositoryFake).getSellers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSellerAdminFakes()] });
    TestBed.inject(SellerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SellerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

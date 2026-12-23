import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { ShopfrontStore } from '@marketplace/selling/shopfront/data-access';
import { provideShopfrontFakes } from './provide-shopfront-fakes';

describe(provideShopfrontFakes, () => {
  it('starts with a few listings to put in the window', async () => {
    TestBed.configureTestingModule({
      providers: [provideShopfrontFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShopfrontStore).listings(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideShopfrontFakes({
          sellers: [sellerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SellerRepositoryFake).getSellers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideShopfrontFakes()] });
    TestBed.inject(SellerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SellerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

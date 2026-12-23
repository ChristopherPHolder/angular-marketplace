import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import { ReturnedGoodsStore } from '@marketplace/warehouse/returned-goods/data-access';
import { provideReturnedGoodsFakes } from './provide-returned-goods-fakes';

describe(provideReturnedGoodsFakes, () => {
  it('starts with a few claims', async () => {
    TestBed.configureTestingModule({
      providers: [provideReturnedGoodsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReturnedGoodsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReturnedGoodsFakes({
          claims: [claimMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ClaimRepositoryFake).getClaims()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideReturnedGoodsFakes()],
    });
    TestBed.inject(ClaimRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ClaimRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

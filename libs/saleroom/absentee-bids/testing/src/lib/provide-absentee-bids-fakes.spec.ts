import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BidRepository } from '@marketplace/entities/bid/data-access';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import { AbsenteeBidsStore } from '@marketplace/saleroom/absentee-bids/data-access';
import { provideAbsenteeBidsFakes } from './provide-absentee-bids-fakes';

describe(provideAbsenteeBidsFakes, () => {
  it('starts with a few bids', async () => {
    TestBed.configureTestingModule({
      providers: [provideAbsenteeBidsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AbsenteeBidsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAbsenteeBidsFakes({ bids: [bidMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(BidRepositoryFake).getBids()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAbsenteeBidsFakes()] });
    TestBed.inject(BidRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BidRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

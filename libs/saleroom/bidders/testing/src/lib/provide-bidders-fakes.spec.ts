import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BidderRepository } from '@marketplace/entities/bidder/data-access';
import {
  BidderRepositoryFake,
  bidderMother,
} from '@marketplace/entities/bidder/testing';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { provideBiddersFakes } from './provide-bidders-fakes';

describe(provideBiddersFakes, () => {
  it('starts with a few bidders', async () => {
    TestBed.configureTestingModule({
      providers: [provideBiddersFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BiddersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBiddersFakes({
          bidders: [bidderMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BidderRepositoryFake).getBidders()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBiddersFakes()] });
    TestBed.inject(BidderRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BidderRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

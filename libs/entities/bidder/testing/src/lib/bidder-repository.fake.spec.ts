import { TestBed } from '@angular/core/testing';
import { BidderRepository } from '@marketplace/entities/bidder/data-access';
import { readBidder } from '@marketplace/entities/bidder/model';
import {
  BidderRepositoryFake,
  provideBidderRepositoryFake,
} from './bidder-repository.fake';
import { bidderMother } from './bidder.mother';

describe(BidderRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBidderRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBidderRepositoryFake();

    const created = await repository.create(bidderMother.build());

    expect(fake.getBidders()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBidderRepositoryFake();
    fake.setBidders([bidderMother.build({ status: 'registered' })]);

    await expect(
      repository.change('demo:1', { status: 'blocked' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'approved' }),
    ).toMatchObject({ status: 'approved' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBidderRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBidderRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('bidderMother', () => {
  it('makes complete ones that all differ', () => {
    const all = bidderMother.list(12);

    expect(all.map(readBidder)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBidderRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideBidderRepositoryFake()],
  });
  const fake = TestBed.inject(BidderRepositoryFake);
  fake.setBidders(bidderMother.list(5));
  return { fake, repository: TestBed.inject(BidderRepository) };
}

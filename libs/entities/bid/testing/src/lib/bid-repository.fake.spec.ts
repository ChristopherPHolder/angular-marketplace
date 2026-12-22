import { TestBed } from '@angular/core/testing';
import { BidRepository } from '@marketplace/entities/bid/data-access';
import { readBid } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  provideBidRepositoryFake,
} from './bid-repository.fake';
import { bidMother } from './bid.mother';

describe(BidRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBidRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBidRepositoryFake();

    const created = await repository.create(bidMother.build());

    expect(fake.getBids()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBidRepositoryFake();
    fake.setBids([bidMother.build({ status: 'leading' })]);

    await expect(
      repository.change('demo:1', { status: 'lost' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'outbid' }),
    ).toMatchObject({ status: 'outbid' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBidRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBidRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('bidMother', () => {
  it('makes complete ones that all differ', () => {
    const all = bidMother.list(12);

    expect(all.map(readBid)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBidRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideBidRepositoryFake()] });
  const fake = TestBed.inject(BidRepositoryFake);
  fake.setBids(bidMother.list(5));
  return { fake, repository: TestBed.inject(BidRepository) };
}

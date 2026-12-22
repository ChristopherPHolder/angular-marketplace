import { TestBed } from '@angular/core/testing';
import { PayoutRepository } from '@marketplace/entities/payout/data-access';
import { readPayout } from '@marketplace/entities/payout/model';
import {
  PayoutRepositoryFake,
  providePayoutRepositoryFake,
} from './payout-repository.fake';
import { payoutMother } from './payout.mother';

describe(PayoutRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPayoutRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPayoutRepositoryFake();

    const created = await repository.create(payoutMother.build());

    expect(fake.getPayouts()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPayoutRepositoryFake();
    fake.setPayouts([payoutMother.build({ status: 'scheduled' })]);

    await expect(
      repository.change('demo:1', { status: 'paid' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'sent' })).toMatchObject(
      { status: 'sent' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createPayoutRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPayoutRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('payoutMother', () => {
  it('makes complete ones that all differ', () => {
    const all = payoutMother.list(12);

    expect(all.map(readPayout)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPayoutRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePayoutRepositoryFake()],
  });
  const fake = TestBed.inject(PayoutRepositoryFake);
  fake.setPayouts(payoutMother.list(5));
  return { fake, repository: TestBed.inject(PayoutRepository) };
}

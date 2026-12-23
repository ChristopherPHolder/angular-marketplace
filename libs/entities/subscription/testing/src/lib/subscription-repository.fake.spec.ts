import { TestBed } from '@angular/core/testing';
import { SubscriptionRepository } from '@marketplace/entities/subscription/data-access';
import { readSubscription } from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  provideSubscriptionRepositoryFake,
} from './subscription-repository.fake';
import { subscriptionMother } from './subscription.mother';

describe(SubscriptionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSubscriptionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSubscriptionRepositoryFake();

    const created = await repository.create(subscriptionMother.build());

    expect(fake.getSubscriptions()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSubscriptionRepositoryFake();
    fake.setSubscriptions([subscriptionMother.build({ status: 'trial' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSubscriptionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSubscriptionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('subscriptionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = subscriptionMother.list(12);

    expect(all.map(readSubscription)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSubscriptionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSubscriptionRepositoryFake()],
  });
  const fake = TestBed.inject(SubscriptionRepositoryFake);
  fake.setSubscriptions(subscriptionMother.list(5));
  return { fake, repository: TestBed.inject(SubscriptionRepository) };
}

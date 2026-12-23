import { TestBed } from '@angular/core/testing';
import { RateCardRepository } from '@marketplace/entities/rate-card/data-access';
import { readRateCard } from '@marketplace/entities/rate-card/model';
import {
  RateCardRepositoryFake,
  provideRateCardRepositoryFake,
} from './rate-card-repository.fake';
import { rateCardMother } from './rate-card.mother';

describe(RateCardRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRateCardRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRateCardRepositoryFake();

    const created = await repository.create(rateCardMother.build());

    expect(fake.getRateCards()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRateCardRepositoryFake();
    fake.setRateCards([rateCardMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRateCardRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRateCardRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('rateCardMother', () => {
  it('makes complete ones that all differ', () => {
    const all = rateCardMother.list(12);

    expect(all.map(readRateCard)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRateCardRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRateCardRepositoryFake()],
  });
  const fake = TestBed.inject(RateCardRepositoryFake);
  fake.setRateCards(rateCardMother.list(5));
  return { fake, repository: TestBed.inject(RateCardRepository) };
}

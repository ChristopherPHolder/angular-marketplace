import { TestBed } from '@angular/core/testing';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import { readPromotion } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  providePromotionRepositoryFake,
} from './promotion-repository.fake';
import { promotionMother } from './promotion.mother';

describe(PromotionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPromotionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPromotionRepositoryFake();

    const created = await repository.create(promotionMother.build());

    expect(fake.getPromotions()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPromotionRepositoryFake();
    fake.setPromotions([promotionMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'planned' }),
    ).toMatchObject({ status: 'planned' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPromotionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPromotionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('promotionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = promotionMother.list(12);

    expect(all.map(readPromotion)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPromotionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePromotionRepositoryFake()],
  });
  const fake = TestBed.inject(PromotionRepositoryFake);
  fake.setPromotions(promotionMother.list(5));
  return { fake, repository: TestBed.inject(PromotionRepository) };
}

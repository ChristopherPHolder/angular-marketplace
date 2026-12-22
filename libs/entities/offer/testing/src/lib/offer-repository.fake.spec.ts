import { TestBed } from '@angular/core/testing';
import { OfferRepository } from '@marketplace/entities/offer/data-access';
import { readOffer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  provideOfferRepositoryFake,
} from './offer-repository.fake';
import { offerMother } from './offer.mother';

describe(OfferRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createOfferRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createOfferRepositoryFake();

    const created = await repository.create(offerMother.build());

    expect(fake.getOffers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createOfferRepositoryFake();
    fake.setOffers([offerMother.build({ status: 'open' })]);

    await expect(
      repository.change('demo:1', { status: 'paid' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'countered' }),
    ).toMatchObject({ status: 'countered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createOfferRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createOfferRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('offerMother', () => {
  it('makes complete ones that all differ', () => {
    const all = offerMother.list(12);

    expect(all.map(readOffer)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createOfferRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideOfferRepositoryFake()] });
  const fake = TestBed.inject(OfferRepositoryFake);
  fake.setOffers(offerMother.list(5));
  return { fake, repository: TestBed.inject(OfferRepository) };
}

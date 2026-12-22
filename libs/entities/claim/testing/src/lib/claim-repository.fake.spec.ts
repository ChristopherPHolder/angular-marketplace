import { TestBed } from '@angular/core/testing';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import { readClaim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  provideClaimRepositoryFake,
} from './claim-repository.fake';
import { claimMother } from './claim.mother';

describe(ClaimRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createClaimRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createClaimRepositoryFake();

    const created = await repository.create(claimMother.build());

    expect(fake.getClaims()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createClaimRepositoryFake();
    fake.setClaims([claimMother.build({ status: 'open' })]);

    await expect(
      repository.change('demo:1', { status: 'escalated' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'waiting-for-seller' }),
    ).toMatchObject({ status: 'waiting-for-seller' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createClaimRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createClaimRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('claimMother', () => {
  it('makes complete ones that all differ', () => {
    const all = claimMother.list(12);

    expect(all.map(readClaim)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createClaimRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideClaimRepositoryFake()] });
  const fake = TestBed.inject(ClaimRepositoryFake);
  fake.setClaims(claimMother.list(5));
  return { fake, repository: TestBed.inject(ClaimRepository) };
}

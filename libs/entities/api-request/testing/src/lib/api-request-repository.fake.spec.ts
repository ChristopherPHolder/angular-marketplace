import { TestBed } from '@angular/core/testing';
import { ApiRequestRepository } from '@marketplace/entities/api-request/data-access';
import { readApiRequest } from '@marketplace/entities/api-request/model';
import {
  ApiRequestRepositoryFake,
  provideApiRequestRepositoryFake,
} from './api-request-repository.fake';
import { apiRequestMother } from './api-request.mother';

describe(ApiRequestRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createApiRequestRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createApiRequestRepositoryFake();

    const created = await repository.create(apiRequestMother.build());

    expect(fake.getApiRequests()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('fails on request', async () => {
    const { repository, fake } = createApiRequestRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createApiRequestRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('apiRequestMother', () => {
  it('makes complete ones that all differ', () => {
    const all = apiRequestMother.list(12);

    expect(all.map(readApiRequest)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createApiRequestRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideApiRequestRepositoryFake()],
  });
  const fake = TestBed.inject(ApiRequestRepositoryFake);
  fake.setApiRequests(apiRequestMother.list(5));
  return { fake, repository: TestBed.inject(ApiRequestRepository) };
}

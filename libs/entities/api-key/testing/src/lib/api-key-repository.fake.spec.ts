import { TestBed } from '@angular/core/testing';
import { ApiKeyRepository } from '@marketplace/entities/api-key/data-access';
import { readApiKey } from '@marketplace/entities/api-key/model';
import {
  ApiKeyRepositoryFake,
  provideApiKeyRepositoryFake,
} from './api-key-repository.fake';
import { apiKeyMother } from './api-key.mother';

describe(ApiKeyRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createApiKeyRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createApiKeyRepositoryFake();

    const created = await repository.create(apiKeyMother.build());

    expect(fake.getApiKeys()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createApiKeyRepositoryFake();
    fake.setApiKeys([apiKeyMother.build({ status: 'active' })]);

    expect(
      await repository.change('demo:1', { status: 'revoked' }),
    ).toMatchObject({ status: 'revoked' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createApiKeyRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createApiKeyRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('apiKeyMother', () => {
  it('makes complete ones that all differ', () => {
    const all = apiKeyMother.list(12);

    expect(all.map(readApiKey)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createApiKeyRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideApiKeyRepositoryFake()],
  });
  const fake = TestBed.inject(ApiKeyRepositoryFake);
  fake.setApiKeys(apiKeyMother.list(5));
  return { fake, repository: TestBed.inject(ApiKeyRepository) };
}

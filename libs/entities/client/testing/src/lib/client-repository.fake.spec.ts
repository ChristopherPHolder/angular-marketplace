import { TestBed } from '@angular/core/testing';
import { ClientRepository } from '@marketplace/entities/client/data-access';
import { readClient } from '@marketplace/entities/client/model';
import {
  ClientRepositoryFake,
  provideClientRepositoryFake,
} from './client-repository.fake';
import { clientMother } from './client.mother';

describe(ClientRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createClientRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createClientRepositoryFake();

    const created = await repository.create(clientMother.build());

    expect(fake.getClients()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createClientRepositoryFake();
    fake.setClients([clientMother.build({ status: 'trial' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createClientRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createClientRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('clientMother', () => {
  it('makes complete ones that all differ', () => {
    const all = clientMother.list(12);

    expect(all.map(readClient)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createClientRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideClientRepositoryFake()],
  });
  const fake = TestBed.inject(ClientRepositoryFake);
  fake.setClients(clientMother.list(5));
  return { fake, repository: TestBed.inject(ClientRepository) };
}

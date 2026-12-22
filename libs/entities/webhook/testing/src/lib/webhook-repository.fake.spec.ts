import { TestBed } from '@angular/core/testing';
import { WebhookRepository } from '@marketplace/entities/webhook/data-access';
import { readWebhook } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
} from './webhook-repository.fake';
import { webhookMother } from './webhook.mother';

describe(WebhookRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createWebhookRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createWebhookRepositoryFake();

    const created = await repository.create(webhookMother.build());

    expect(fake.getWebhooks()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createWebhookRepositoryFake();
    fake.setWebhooks([webhookMother.build({ status: 'active' })]);

    expect(
      await repository.change('demo:1', { status: 'failing' }),
    ).toMatchObject({ status: 'failing' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createWebhookRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createWebhookRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('webhookMother', () => {
  it('makes complete ones that all differ', () => {
    const all = webhookMother.list(12);

    expect(all.map(readWebhook)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createWebhookRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideWebhookRepositoryFake()],
  });
  const fake = TestBed.inject(WebhookRepositoryFake);
  fake.setWebhooks(webhookMother.list(5));
  return { fake, repository: TestBed.inject(WebhookRepository) };
}

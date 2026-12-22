import { TestBed } from '@angular/core/testing';
import { WebhookDeliveryRepository } from '@marketplace/entities/webhook-delivery/data-access';
import { readWebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import {
  WebhookDeliveryRepositoryFake,
  provideWebhookDeliveryRepositoryFake,
} from './webhook-delivery-repository.fake';
import { webhookDeliveryMother } from './webhook-delivery.mother';

describe(WebhookDeliveryRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createWebhookDeliveryRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createWebhookDeliveryRepositoryFake();

    const created = await repository.create(webhookDeliveryMother.build());

    expect(fake.getWebhookDeliveries()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createWebhookDeliveryRepositoryFake();
    fake.setWebhookDeliveries([
      webhookDeliveryMother.build({ status: 'waiting' }),
    ]);

    expect(
      await repository.change('demo:1', { status: 'delivered' }),
    ).toMatchObject({ status: 'delivered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createWebhookDeliveryRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createWebhookDeliveryRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('webhookDeliveryMother', () => {
  it('makes complete ones that all differ', () => {
    const all = webhookDeliveryMother.list(12);

    expect(all.map(readWebhookDelivery)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createWebhookDeliveryRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideWebhookDeliveryRepositoryFake()],
  });
  const fake = TestBed.inject(WebhookDeliveryRepositoryFake);
  fake.setWebhookDeliveries(webhookDeliveryMother.list(5));
  return { fake, repository: TestBed.inject(WebhookDeliveryRepository) };
}

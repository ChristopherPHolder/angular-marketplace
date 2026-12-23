import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWebhookDeliveryRepositoryFake } from '@marketplace/entities/webhook-delivery/testing';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { WebhooksStore } from './webhooks-store';

describe(WebhooksStore, () => {
  it('lists again after something was removed', async () => {
    const { store, webhookFake } = createStore();
    webhookFake.setWebhooks(webhookMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(webhookMother.build({ status: 'active' })),
    ).toContainEqual({ value: 'paused', label: 'Pause' });
  });

  it('takes a step', async () => {
    const { store, webhookFake } = createStore();
    const webhook = webhookMother.build({ status: 'active' });
    webhookFake.setWebhooks([webhook]);

    await expect(store.move(webhook, 'paused')).resolves.toMatchObject({
      status: 'paused',
    });

    expect(webhookFake.getWebhooks()).toMatchObject([{ status: 'paused' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideWebhookRepositoryFake(),
        provideWebhookDeliveryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(WebhooksStore),
      webhookFake: TestBed.inject(WebhookRepositoryFake),
    };
  }
});

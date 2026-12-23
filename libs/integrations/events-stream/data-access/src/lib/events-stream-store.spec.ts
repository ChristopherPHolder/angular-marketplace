import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNotificationRepositoryFake } from '@marketplace/entities/notification/testing';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { EventsStreamStore } from './events-stream-store';

describe(EventsStreamStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'filter-a-subscription',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/events-stream/filter-a-subscription',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideWebhookRepositoryFake(),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(EventsStreamStore),
      api: TestBed.inject(ApiClientFake),
      webhookFake: TestBed.inject(WebhookRepositoryFake),
    };
  }
});

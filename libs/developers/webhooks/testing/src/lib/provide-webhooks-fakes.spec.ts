import { TestBed } from '@angular/core/testing';
import { WebhooksStore } from '@marketplace/developers/webhooks/data-access';
import { WebhookRepository } from '@marketplace/entities/webhook/data-access';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { provideWebhooksFakes } from './provide-webhooks-fakes';

describe(provideWebhooksFakes, () => {
  it('starts with a few webhooks', async () => {
    TestBed.configureTestingModule({ providers: [provideWebhooksFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(WebhooksStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideWebhooksFakes({
          webhooks: [webhookMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(WebhookRepositoryFake).getWebhooks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideWebhooksFakes()] });
    TestBed.inject(WebhookRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(WebhookRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

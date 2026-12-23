import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { WebhookRepository } from '@marketplace/entities/webhook/data-access';
import {
  WebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import { provideEventsStreamFakes } from './provide-events-stream-fakes';

describe(provideEventsStreamFakes, () => {
  it('starts with a few webhooks', async () => {
    TestBed.configureTestingModule({
      providers: [provideEventsStreamFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EventsStreamStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEventsStreamFakes({
          webhooks: [webhookMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(WebhookRepositoryFake).getWebhooks()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEventsStreamFakes()] });
    TestBed.inject(WebhookRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(WebhookRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

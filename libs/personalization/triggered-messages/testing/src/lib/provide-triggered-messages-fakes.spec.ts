import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MessageTemplateRepository } from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import { provideTriggeredMessagesFakes } from './provide-triggered-messages-fakes';

describe(provideTriggeredMessagesFakes, () => {
  it('starts with a few messages', async () => {
    TestBed.configureTestingModule({
      providers: [provideTriggeredMessagesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TriggeredMessagesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTriggeredMessagesFakes({
          messageTemplates: [messageTemplateMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideTriggeredMessagesFakes()],
    });
    TestBed.inject(MessageTemplateRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MessageTemplateRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

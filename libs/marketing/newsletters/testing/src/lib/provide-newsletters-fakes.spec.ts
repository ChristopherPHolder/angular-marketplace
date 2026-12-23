import { TestBed } from '@angular/core/testing';
import { MessageTemplateRepository } from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import { NewslettersStore } from '@marketplace/marketing/newsletters/data-access';
import { provideNewslettersFakes } from './provide-newsletters-fakes';

describe(provideNewslettersFakes, () => {
  it('starts with a few messages', async () => {
    TestBed.configureTestingModule({ providers: [provideNewslettersFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(NewslettersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideNewslettersFakes({
          messageTemplates: [messageTemplateMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideNewslettersFakes()] });
    TestBed.inject(MessageTemplateRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MessageTemplateRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

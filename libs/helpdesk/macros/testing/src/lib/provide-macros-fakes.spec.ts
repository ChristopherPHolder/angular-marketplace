import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MessageTemplateRepository } from '@marketplace/entities/message-template/data-access';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
} from '@marketplace/entities/message-template/testing';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import { provideMacrosFakes } from './provide-macros-fakes';

describe(provideMacrosFakes, () => {
  it('starts with a few messages', async () => {
    TestBed.configureTestingModule({
      providers: [provideMacrosFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MacrosStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMacrosFakes({
          messageTemplates: [messageTemplateMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MessageTemplateRepositoryFake).getMessageTemplates(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMacrosFakes()] });
    TestBed.inject(MessageTemplateRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MessageTemplateRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

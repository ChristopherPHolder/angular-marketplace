import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { EmailsStore } from './emails-store';

describe(EmailsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, messageTemplateFake } = createStore();
    messageTemplateFake.setMessageTemplates(messageTemplateMother.list(3));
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
      store.steps(messageTemplateMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(
      store.steps(messageTemplateMother.build({ status: 'archived' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, messageTemplateFake } = createStore();
    const messageTemplate = messageTemplateMother.build({ status: 'draft' });
    messageTemplateFake.setMessageTemplates([messageTemplate]);

    await expect(store.move(messageTemplate, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(messageTemplateFake.getMessageTemplates()).toMatchObject([
      { status: 'active' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('test-an-email', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'content/emails/test-an-email',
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
        provideMessageTemplateRepositoryFake(),
        provideMediaAssetRepositoryFake(),
        provideArticleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(EmailsStore),
      api: TestBed.inject(ApiClientFake),
      messageTemplateFake: TestBed.inject(MessageTemplateRepositoryFake),
    };
  }
});

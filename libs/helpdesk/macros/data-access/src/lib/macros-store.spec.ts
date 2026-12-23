import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCaseRepositoryFake } from '@marketplace/entities/case/testing';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { MacrosStore } from './macros-store';

describe(MacrosStore, () => {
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

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/helpdesk/macros/organise-reply-folders';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('organise-reply-folders'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('organise-reply-folders', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMessageTemplateRepositoryFake(),
        provideCaseRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MacrosStore),
      api: TestBed.inject(ApiClientFake),
      messageTemplateFake: TestBed.inject(MessageTemplateRepositoryFake),
    };
  }
});

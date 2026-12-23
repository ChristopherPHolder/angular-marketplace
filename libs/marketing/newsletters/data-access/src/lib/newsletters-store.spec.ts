import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMarketingCampaignRepositoryFake } from '@marketplace/entities/marketing-campaign/testing';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { NewslettersStore } from './newsletters-store';

describe(NewslettersStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMessageTemplateRepositoryFake(),
        provideSegmentRepositoryFake(),
        provideMarketingCampaignRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(NewslettersStore),
      messageTemplateFake: TestBed.inject(MessageTemplateRepositoryFake),
    };
  }
});

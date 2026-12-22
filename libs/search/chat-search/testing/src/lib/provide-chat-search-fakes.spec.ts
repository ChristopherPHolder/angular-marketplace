import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ConversationRepository } from '@marketplace/entities/conversation/data-access';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { ChatSearchStore } from '@marketplace/search/chat-search/data-access';
import { provideChatSearchFakes } from './provide-chat-search-fakes';

describe(provideChatSearchFakes, () => {
  it('starts with a few conversations', async () => {
    TestBed.configureTestingModule({
      providers: [provideChatSearchFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ChatSearchStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideChatSearchFakes({
          conversations: [conversationMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ConversationRepositoryFake).getConversations(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideChatSearchFakes()] });
    TestBed.inject(ConversationRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ConversationRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { ConversationRepository } from '@marketplace/entities/conversation/data-access';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { provideForumsFakes } from './provide-forums-fakes';

describe(provideForumsFakes, () => {
  it('starts with a few conversations', async () => {
    TestBed.configureTestingModule({ providers: [provideForumsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ForumsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideForumsFakes({
          conversations: [conversationMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(ConversationRepositoryFake).getConversations(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideForumsFakes()] });
    TestBed.inject(ConversationRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ConversationRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

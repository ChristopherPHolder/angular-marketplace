import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  conversationMother,
  provideConversationRepositoryFake,
  ConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { ConversationsPage } from './conversations-page';

describe(ConversationsPage, () => {
  it('shows what there is', async () => {
    const one = conversationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideConversationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ConversationRepositoryFake).setConversations([one]);
    TestBed.createComponent(ConversationsPage);

    expect(
      (await screen.findAllByText(conversationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});

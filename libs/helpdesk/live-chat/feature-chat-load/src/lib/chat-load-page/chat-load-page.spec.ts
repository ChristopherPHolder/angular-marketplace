import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import {
  LiveChatSeed,
  provideLiveChatFakes,
} from '@marketplace/helpdesk/live-chat/testing';
import { ChatLoadPage } from '../chat-load-page/chat-load-page';

describe(ChatLoadPage, () => {
  it('shows the newest', async () => {
    openPage({ conversations: [conversationMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          conversationTitle(conversationMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ conversations: conversationMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ conversations: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          conversationTitle(conversationMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Chat sessions/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/helpdesk/live-chat');
  });

  function openPage(seed: LiveChatSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideLiveChatFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ConversationRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ChatLoadPage);
    return fake;
  }
});

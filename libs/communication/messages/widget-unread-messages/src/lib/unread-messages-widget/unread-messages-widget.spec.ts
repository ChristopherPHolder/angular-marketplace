import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  MessagesSeed,
  provideMessagesFakes,
} from '@marketplace/communication/messages/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { conversationMother } from '@marketplace/entities/conversation/testing';
import { UnreadMessagesWidget } from '../unread-messages-widget/unread-messages-widget';

describe(UnreadMessagesWidget, () => {
  it('counts what there is', async () => {
    mountUnreadMessages();
    const first = await screen.findByRole('link', { name: /New messages/ });

    await expect.poll(() => first.textContent).toContain('2');
    await expect
      .poll(() => first.getAttribute('href'))
      .toBe('/wheels/communication/messages');
  });

  it('says how many wait to who can’t see the dot', async () => {
    mountUnreadMessages();

    expect(
      await screen.findByRole('link', { name: /2 waiting/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountUnreadMessages({
    seed = { conversations: conversationMother.list(2, { unread: 1 }) },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: MessagesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMessagesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(UnreadMessagesWidget);
  }
});

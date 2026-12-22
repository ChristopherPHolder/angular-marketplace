import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';
import { conversationMother } from '@marketplace/entities/conversation/testing';
import { ChatSearchDigest } from '../chat-search-digest/chat-search-digest';

describe(ChatSearchDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = conversationMother.list(2);
    mountChatSearchDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(conversationTitle));
  });

  function mountChatSearchDigest(
    total: number,
    newest: readonly Conversation[],
  ) {
    TestBed.createComponent(ChatSearchDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});

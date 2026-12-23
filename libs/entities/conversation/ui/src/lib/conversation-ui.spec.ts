import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { conversationMother } from '@marketplace/entities/conversation/testing';
import { screen } from '@testing-library/dom';
import { ConversationCard } from './conversation-card/conversation-card';
import { ConversationLabel } from './conversation-label/conversation-label';
import { ConversationRow } from './conversation-row/conversation-row';
import { ConversationTile } from './conversation-tile/conversation-tile';
import { provideRouter } from '@angular/router';

describe('the views of a conversation', () => {
  it('shows a card with a link to it', async () => {
    mount(ConversationCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ConversationRow],
    ['tile', ConversationTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ConversationLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const conversation = conversationMother.build({
    ...{ id: 'demo:1', subject: 'Comet', status: 'open' },

    lastMessageAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('conversation', () => conversation),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}

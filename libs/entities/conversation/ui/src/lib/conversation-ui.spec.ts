import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { conversationMother } from '@marketplace/entities/conversation/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ConversationCard } from './conversation-card/conversation-card';
import { ConversationHeader } from './conversation-header/conversation-header';
import { ConversationHoverCard } from './conversation-hover-card/conversation-hover-card';
import { ConversationLabel } from './conversation-label/conversation-label';
import { ConversationPicker } from './conversation-picker/conversation-picker';
import { ConversationRow } from './conversation-row/conversation-row';
import { ConversationSkeleton } from './conversation-skeleton/conversation-skeleton';
import { ConversationSummary } from './conversation-summary/conversation-summary';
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

  it('is the heading of its page', async () => {
    mount(ConversationHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(ConversationLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(ConversationSummary);

    expect((await screen.findAllByText('Last message')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ConversationHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const conversations = [
      conversationMother.build({
        id: 'demo:1',
        subject: 'Comet',
        status: 'open',
      }),
      conversationMother.build({
        id: 'demo:2',
        subject: 'Zephyr',
        status: 'open',
      }),
    ];
    TestBed.createComponent(ConversationPicker, {
      bindings: [
        inputBinding('conversations', () => conversations),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ConversationSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading conversations');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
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

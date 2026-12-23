import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import {
  AccountContactsSeed,
  provideAccountContactsFakes,
} from '@marketplace/organization/account-contacts/testing';
import { OpenConversationsWidget } from '../open-conversations-widget/open-conversations-widget';

describe(OpenConversationsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenConversations({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(conversationMother.list(4).map((one) => one.subject)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenConversations({ label: 'In a tab' });

    await screen.findAllByText(conversationMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Open conversations' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenConversations({
      seed: { conversations: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No conversation is open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenConversations({ seed: { conversations: [] } });

    const words = await screen.findByText('No conversation is open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenConversations({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenConversations();

    expect(
      (await screen.findAllByText(conversationMother.list(1)[0].subject))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountOpenConversations({
    seed = {
      conversations: conversationMother.list(4, {
        status: 'open',
        lastMessageAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AccountContactsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAccountContactsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ConversationRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenConversationsWidget);
    return repository;
  }
});

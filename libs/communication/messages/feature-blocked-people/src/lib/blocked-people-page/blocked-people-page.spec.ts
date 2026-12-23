import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  MessagesSeed,
  provideMessagesFakes,
} from '@marketplace/communication/messages/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { BlockedPeoplePage } from '../blocked-people-page/blocked-people-page';

describe(BlockedPeoplePage, () => {
  it('shows what there is', async () => {
    const conversations = conversationMother.list(3, { status: 'blocked' });
    await openPage({ conversations });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Blocked people' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(conversationTitle(conversations[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      conversations: [
        conversationMother.build({
          id: 'demo:1',
          subject: 'Lantern',
          status: 'blocked',
        }),
        conversationMother.build({
          id: 'demo:2',
          subject: 'Compass',
          status: 'blocked',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { conversations: conversationMother.list(2, { status: 'blocked' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const conversations = conversationMother.list(1, { status: 'blocked' });
    await openPage({ conversations }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ConversationRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(conversationTitle(conversations[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      conversations: conversationMother.list(2, { status: 'blocked' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ConversationRepositoryFake)
          .getConversations()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  async function openPage(seed: MessagesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMessagesFakes(seed),
        provideRouter(
          [{ path: 'page', component: BlockedPeoplePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ConversationRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});

import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideForumsFakes } from '@marketplace/community/forums/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import { StartAThreadPage } from '../start-a-thread-page/start-a-thread-page';

describe(StartAThreadPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ About: 'Harbour', Kind: 'Private' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post it' }),
    );

    expect(
      await screen.findByText('It is up. We tell you when somebody answers.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(ConversationRepositoryFake).getConversations(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Post it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(
      TestBed.inject(ConversationRepositoryFake).getConversations(),
    ).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(ConversationRepositoryFake).refuse(503);
    await fillInForm({ About: 'Harbour', Kind: 'Private' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Post it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideForumsFakes({ conversations: [] }), provideRouter([])],
    });
    TestBed.createComponent(StartAThreadPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});

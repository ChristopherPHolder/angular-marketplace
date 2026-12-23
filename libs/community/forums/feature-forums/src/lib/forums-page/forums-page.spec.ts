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
  ForumsSeed,
  provideForumsFakes,
} from '@marketplace/community/forums/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
} from '@marketplace/entities/conversation/testing';
import { ForumsPage } from '../forums-page/forums-page';

describe(ForumsPage, () => {
  it('shows what there is', async () => {
    const conversations = conversationMother.list(3, { kind: 'forum' });
    await openPage({ conversations });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Forums' }),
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
          kind: 'forum',
        }),
        conversationMother.build({
          id: 'demo:2',
          subject: 'Compass',
          kind: 'forum',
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
      { conversations: conversationMother.list(2, { kind: 'forum' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const conversations = conversationMother.list(1, { kind: 'forum' });
    await openPage({ conversations }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ConversationRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(conversationTitle(conversations[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: ForumsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideForumsFakes(seed),
        provideRouter(
          [{ path: 'page', component: ForumsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ConversationRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideGuidesFakes } from '@marketplace/discovery/guides/testing';
import {
  CommentRepositoryFake,
  commentMother,
} from '@marketplace/entities/comment/testing';
import { GuideCommentsWidget } from './guide-comments-widget';

const ada = userMother.buyer({ id: 'demo:1', name: 'Ada Field' });
const comments = [
  { text: 'First!', authorId: 'demo:1', writtenAt: '2026-03-01T10:00:00Z' },
  { text: 'Thank you', authorId: 'demo:2', writtenAt: '2026-03-02T10:00:00Z' },
].map((one, n) =>
  commentMother.build({
    ...one,
    id: `demo:${n}`,
    guideId: 'demo:7',
    status: 'published',
  }),
);

describe(GuideCommentsWidget, () => {
  it('says what people wrote, in the order they wrote it', async () => {
    mountGuideComments();

    await screen.findByRole('heading', { name: 'Comments (2)' });
    expect(readComments()).toEqual([
      expect.stringContaining('First!'),
      expect.stringContaining('Thank you'),
    ]);
  });

  it('starts with the newest where a market wants that', async () => {
    mountGuideComments({ options: { order: 'newest first', count: 1 } });

    await screen.findByText('Thank you');
    expect(readComments()).toHaveLength(1);

    await userEvent.click(screen.getByRole('button', { name: 'Show more' }));

    await screen.findByText('First!');
  });

  it('shows more than the server gives at once', async () => {
    const many = Array.from({ length: 120 }, (_, n) => ({
      ...comments[0],
      id: `demo:${n}`,
    }));
    mountGuideComments({ options: { count: 80 }, comments: many });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show more' }),
    );

    await expect.poll(readComments).toHaveLength(120);
  });

  it('asks people to sign in first, and brings them back', async () => {
    mountGuideComments();

    const link = await screen.findByRole('link', { name: 'signed in' });
    expect(link.getAttribute('href')).toBe('/wheels/sign-in?returnTo=%2F');
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('publishes what somebody writes, and starts again', async () => {
    mountGuideComments({ isSignedIn: true });

    const field = await screen.findByRole('textbox', { name: /Your comment/ });
    await userEvent.type(field, 'Very useful');
    await userEvent.click(
      screen.getByRole('button', { name: 'Publish comment' }),
    );

    await screen.findByText('Your comment is published');
    await expect.poll(readComments).toHaveLength(3);
    expect(TestBed.inject(CommentRepositoryFake).all()[0]).toMatchObject({
      text: 'Very useful',
      authorId: 'demo:1',
      guideId: 'demo:7',
    });
    await expect
      .poll(() => screen.getByRole<HTMLTextAreaElement>('textbox').value)
      .toBe('');
    expect(screen.queryByText('Fill this in')).toBeNull();
  });

  it('keeps the words when sending failed', async () => {
    mountGuideComments({ isSignedIn: true });
    const field = await screen.findByRole<HTMLTextAreaElement>('textbox', {
      name: /Your comment/,
    });
    await userEvent.type(field, 'Very useful');
    TestBed.inject(CommentRepositoryFake).refuse(503);

    await userEvent.click(
      screen.getByRole('button', { name: 'Publish comment' }),
    );

    await screen.findByText(/That didn’t work/);
    expect(field.value).toBe('Very useful');
  });

  it('lets people take back only their own', async () => {
    mountGuideComments({ isSignedIn: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Delete' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really delete it' }),
    );

    await expect
      .poll(readComments)
      .toEqual([expect.stringContaining('Thank you')]);
  });

  it('has no form where a market takes no more', async () => {
    mountGuideComments({ options: { open: false } });

    await screen.findByText('First!');
    expect(screen.queryByText('Write a comment')).toBeNull();
  });

  const readComments = () =>
    screen.queryAllByRole('article').map(({ textContent }) => textContent);

  function mountGuideComments({
    isSignedIn = false,
    comments: written = comments,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly isSignedIn?: boolean;
    readonly comments?: typeof comments;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { guideId: 'demo:7' }, ...placed }),
        provideGuidesFakes({ comments: written }),
        provideRouter([{ path: '**', children: [] }]),
        isSignedIn ? provideSignedInUser(ada) : [],
      ],
    });
    TestBed.createComponent(GuideCommentsWidget);
  }
});

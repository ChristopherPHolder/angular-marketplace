import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { commentMother } from '@marketplace/entities/comment/testing';
import { screen } from '@testing-library/dom';
import { CommentCard } from './comment-card/comment-card';
import { CommentLabel } from './comment-label/comment-label';
import { CommentRow } from './comment-row/comment-row';
import { provideRouter } from '@angular/router';

describe('the views of a comment', () => {
  it('shows a card with a link to it', async () => {
    mount(CommentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Published').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', CommentRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(CommentLabel);

    expect(await screen.findByText('Published')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const comment = commentMother.build({
    ...{ id: 'demo:1', authorName: 'Comet', status: 'published' },

    writtenAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('comment', () => comment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}

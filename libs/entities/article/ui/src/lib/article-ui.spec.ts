import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { articleMother } from '@marketplace/entities/article/testing';
import { screen } from '@testing-library/dom';
import { ArticleCard } from './article-card/article-card';
import { ArticleLabel } from './article-label/article-label';
import { ArticleRow } from './article-row/article-row';
import { ArticleSkeleton } from './article-skeleton/article-skeleton';
import { ArticleTile } from './article-tile/article-tile';
import { provideRouter } from '@angular/router';

describe('the views of an article', () => {
  it('shows a card with a link to it', async () => {
    mount(ArticleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ArticleRow],
    ['tile', ArticleTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ArticleLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(ArticleCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-article-label')).toBeNull();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(ArticleSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading articles');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const article = articleMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'published' }),

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('article', () => article)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}

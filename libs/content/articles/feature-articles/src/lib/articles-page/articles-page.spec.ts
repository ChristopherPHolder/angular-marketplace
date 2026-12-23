import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import {
  ArticleSeed,
  article,
  provideArticleFakes,
} from '@marketplace/content/articles/testing';
import { ArticlesPage } from './articles-page';

const ARTICLES = [
  article(),
  article({
    id: 'demo:2',
    title: 'We are open',
    kind: 'news',
    status: 'published',
  }),
];

describe(ArticlesPage, () => {
  it('starts an article, and opens it', async () => {
    const { fake, router } = await openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'New article' }),
    );

    const dialog = await screen.findByRole('dialog');
    await userEvent.type(within(dialog).getByLabelText('Title'), 'Our story');
    await userEvent.click(within(dialog).getByRole('radio', { name: /^Page/ }));
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Start writing' }),
    );

    await expect.poll(() => fake.getArticles()).toHaveLength(3);
    const started = fake.getArticles().find(({ slug }) => slug === 'our-story');
    expect(started).toMatchObject({ kind: 'page', status: 'draft' });
    await expect
      .poll(() => router.url)
      .toBe(
        `/wheels/content/articles/article-editor/${encodeURI(started?.id ?? '')}`,
      );
  });

  it('asks for a title right away when another page leads here', async () => {
    await openPage({}, '/?new=yes');

    expect(await screen.findByRole('dialog')).toBeTruthy();
  });

  it('puts several away at once', async () => {
    const { fake } = await openPage();
    for (const title of ['Winter tyres', 'We are open']) {
      await userEvent.click(
        await screen.findByRole('checkbox', { name: new RegExp(title) }),
      );
    }

    await userEvent.click(screen.getByRole('button', { name: 'Archive (2)' }));

    await expect
      .poll(() => fake.getArticles().map(({ status }) => status))
      .toEqual(['archived', 'archived']);
  });

  it('lets nobody publish who needs an approval', async () => {
    await openPage({ articles: ARTICLES, modules: ['content/approvals'] });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: /Winter tyres/ }),
    );

    expect(screen.getByRole('button', { name: 'Archive (1)' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Publish/ })).toBeNull();
  });

  it('only shows them to people who can’t write', async () => {
    await openPage({
      articles: ARTICLES,
      permissions: ['content.articles.view'],
    });

    await screen.findByRole('link', { name: 'Winter tyres' });

    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(screen.queryByRole('button', { name: 'New article' })).toBeNull();
  });

  it('narrows the list down', async () => {
    await openPage();

    await userEvent.selectOptions(await screen.findByLabelText('Kind'), 'News');

    await expect
      .poll(() => screen.queryByRole('link', { name: 'Winter tyres' }))
      .toBeNull();
    expect(
      await screen.findByRole('link', { name: 'We are open' }),
    ).toBeTruthy();
  });

  async function openPage(
    seed: ArticleSeed = { articles: ARTICLES },
    address = '/',
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: ArticlesPage },
          { path: '**', children: [] },
        ]),
        provideArticleFakes({ articles: ARTICLES, ...seed }),
      ],
    });
    await RouterTestingHarness.create(address);
    return {
      fake: TestBed.inject(ArticleRepositoryFake),
      router: TestBed.inject(Router),
    };
  }
});

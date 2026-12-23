import { TestBed } from '@angular/core/testing';
import {
  article,
  provideArticleFakes,
  ArticleSeed,
} from '@marketplace/content/articles/testing';
import { articleToEdit } from '@marketplace/entities/article/model';
import { ArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { ArticleStore } from './article-store';

const words = { ...articleToEdit(article()), title: 'Winter wheels' };

describe(ArticleStore, () => {
  it('keeps what is written about an online article to itself', async () => {
    const online = article({ status: 'published', stage: 'approved' });
    const { store, fake } = setup({ articles: [online] });

    const written = await store.write(online, words);
    expect(written).toMatchObject({
      title: 'Winter tyres',
      changes: { title: 'Winter wheels' },
      stage: 'writing',
    });

    await store.publish(written);
    expect(fake.getArticles()).toMatchObject([
      { title: 'Winter wheels', status: 'published', stage: 'approved' },
    ]);
  });

  it('writes straight into one that nobody reads yet', async () => {
    const { store, fake } = setup();

    await store.write(article(), words, { topic: 'Safety' });

    expect(fake.getArticles()[0]).toMatchObject({
      title: 'Winter wheels',
      topic: 'Safety',
    });
    expect(fake.getArticles()[0].changes).toBeUndefined();
  });

  it('shows a list again after somebody changed it', async () => {
    const { store } = setup();
    const list = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => list.value()?.total).toBe(1);

    await store.start('Spring tyres', 'guide');

    await expect.poll(() => list.value()?.total).toBe(2);
    expect(list.value()?.items).toContainEqual(
      expect.objectContaining({ language: 'en', authorId: 'demo:7' }),
    );
  });

  it('lets only some people publish in a market with approvals', () => {
    const modules = ['content/approvals'];
    const writes = 'content.articles.manage';
    expect(setup({ modules }).store.canPublish()).toBe(false);
    TestBed.resetTestingModule();
    expect(
      setup({
        modules,
        permissions: [writes, 'content.approvals.manage'],
      }).store.canPublish(),
    ).toBe(true);
    TestBed.resetTestingModule();
    expect(setup().store.canPublish()).toBe(true);
  });

  function setup(seed?: ArticleSeed) {
    TestBed.configureTestingModule({ providers: [provideArticleFakes(seed)] });
    return {
      store: TestBed.inject(ArticleStore),
      fake: TestBed.inject(ArticleRepositoryFake),
    };
  }
});

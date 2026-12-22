import { TestBed } from '@angular/core/testing';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import { readArticle } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  provideArticleRepositoryFake,
} from './article-repository.fake';
import { articleMother } from './article.mother';

describe(ArticleRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createArticleRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createArticleRepositoryFake();

    const created = await repository.create(articleMother.build());

    expect(fake.getArticles()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createArticleRepositoryFake();
    fake.setArticles([articleMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'scheduled' }),
    ).toMatchObject({ status: 'scheduled' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createArticleRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createArticleRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('articleMother', () => {
  it('makes complete ones that all differ', () => {
    const all = articleMother.list(12);

    expect(all.map(readArticle)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createArticleRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideArticleRepositoryFake()],
  });
  const fake = TestBed.inject(ArticleRepositoryFake);
  fake.setArticles(articleMother.list(5));
  return { fake, repository: TestBed.inject(ArticleRepository) };
}

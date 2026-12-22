import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Article } from '@marketplace/entities/article/model';
import { ArticleLoader } from './article-loader';
import { ArticleRepository } from './article-repository';

// Not the mother: that one is built on this library.
const article: Article = {
  id: 'demo:1',
  status: 'draft',
  kind: 'guide',
  title: 'What to check before winter',
  slug: 'before-winter',
  summary: 'Ten minutes that save you a lot of trouble.',
  body: [
    { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
    {
      id: 'b2',
      kind: 'notice',
      tone: 'info',
      title: '',
      text: 'Take your time.',
    },
  ],
  topic: 'Buying',
  tags: ['winter'],
  language: 'en',
  authorId: 'demo:1',
  authorName: 'Somebody',
  stage: 'writing',
  translations: [
    {
      language: 'de',
      title: 'Vor dem Winter',
      summary: 'Zehn Minuten, die sich lohnen.',
      body: [
        { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
        {
          id: 'b2',
          kind: 'notice',
          tone: 'info',
          title: '',
          text: 'Take your time.',
        },
      ],
      basedOn: '1f3a',
      checked: false,
    },
  ],
  figures: [{ value: '3 days', label: 'until the first delivery' }],
  posts: [{ channel: 'short', text: 'Winter is coming. So is our checklist.' }],
  unlisted: false,
  updatedAt: '2026-03-09T12:00:00Z',
  views: 30,
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...article,
    id: `demo:${index + 1}`,
  }));

describe(ArticleRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createArticleRepository();
    api.onGet('markets/orbit/articles', {
      items: createMany(2),
      total: 9,
      page: 2,
      pageSize: 2,
    });

    const page = await repository.list({
      text: 'comet',
      sort: '-id',
      page: 2,
      filters: { id: 'demo:1' },
    });

    expect(page).toMatchObject({
      items: [{ id: 'demo:1' }, { id: 'demo:2' }],
      total: 9,
    });
    expect(api.reads[0].params).toMatchObject({
      text: 'comet',
      sort: '-id',
      page: 2,
      'filter.id': 'demo:1',
    });
  });

  it('leaves out what came in broken', async () => {
    const { repository, api } = createArticleRepository();
    const items = [{ id: 'demo:7' }, article];
    api.onGet('markets/orbit/articles', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([article]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createArticleRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/articles', ({ params }) => {
      const ids = String(params['ids']).split(',');
      return {
        items: all.filter(({ id }) => ids.includes(id)),
        total: 0,
        page: 1,
        pageSize: 50,
      };
    });

    const found = await repository.find([
      'demo:60',
      'demo:99',
      ...all.map(({ id }) => id),
    ]);

    expect(found.slice(0, 2).map(({ id }) => id)).toEqual([
      'demo:60',
      'demo:1',
    ]);
    expect(found).toHaveLength(61);
    expect(api.reads).toHaveLength(2);
  });

  it('sends changes to where it came from', async () => {
    const { repository, api } = createArticleRepository();
    api.onPut('markets/orbit/articles/demo%3A1', ({ body }) => ({
      ...article,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      title: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.title).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { title: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/articles/demo%3A1' },
    ]);
  });
});

describe(ArticleLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createArticleRepository();
    api.onGet('markets/orbit/articles/demo%3A1', article);
    api.onGet('markets/orbit/articles/demo%3A2', { ...article, id: 'demo:2' });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(ArticleLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createArticleRepository();
    api.onGet('markets/orbit/articles', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(ArticleLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createArticleRepository();
    api.fail('GET', 'markets/orbit/articles', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(ArticleLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createArticleRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(ArticleRepository),
    api: TestBed.inject(ApiClientFake),
  };
}

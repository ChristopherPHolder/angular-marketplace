import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { ContentTargetingStore } from './content-targeting-store';

describe(ContentTargetingStore, () => {
  it('lists again after something was removed', async () => {
    const { store, articleFake } = createStore();
    articleFake.setArticles(articleMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(articleMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'scheduled', label: 'Schedule again' });
  });

  it('takes a step', async () => {
    const { store, articleFake } = createStore();
    const article = articleMother.build({ status: 'draft' });
    articleFake.setArticles([article]);

    await expect(store.move(article, 'scheduled')).resolves.toMatchObject({
      status: 'scheduled',
    });

    expect(articleFake.getArticles()).toMatchObject([{ status: 'scheduled' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'target-a-content-block',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'personalization/content-targeting/target-a-content-block',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideArticleRepositoryFake(),
        provideSegmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ContentTargetingStore),
      api: TestBed.inject(ApiClientFake),
      articleFake: TestBed.inject(ArticleRepositoryFake),
    };
  }
});

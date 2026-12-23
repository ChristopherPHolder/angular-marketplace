import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { CalendarStore } from './calendar-store';

describe(CalendarStore, () => {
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
    expect(store.steps(articleMother.build({ status: 'published' }))).toEqual(
      [],
    );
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideArticleRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CalendarStore),
      articleFake: TestBed.inject(ArticleRepositoryFake),
    };
  }
});

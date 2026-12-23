import { TestBed } from '@angular/core/testing';
import { DocsStore } from '@marketplace/developers/docs/data-access';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import {
  ArticleRepositoryFake,
  articleMother,
} from '@marketplace/entities/article/testing';
import { provideDocsFakes } from './provide-docs-fakes';

describe(provideDocsFakes, () => {
  it('starts with a few articles', async () => {
    TestBed.configureTestingModule({ providers: [provideDocsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DocsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDocsFakes({ articles: [articleMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ArticleRepositoryFake).getArticles()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideDocsFakes()] });
    TestBed.inject(ArticleRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ArticleRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});

import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { Press } from './press';

describe(Press, () => {
  it('knows what the press got, the newest first', async () => {
    const { press, articles } = setup();
    articles.setArticles([
      release({ id: 'demo:1', publishedAt: '2026-01-01T00:00:00Z' }),
      release({ id: 'demo:2', publishedAt: '2026-02-01T00:00:00Z' }),
      release({ id: 'demo:3', status: 'draft' }),
      release({ id: 'demo:4', kind: 'news' }),
    ]);

    const releases = TestBed.runInInjectionContext(() => press.releases());

    await expect
      .poll(() => releases.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2', 'demo:1']);
  });

  it('says what the page is about', async () => {
    const { press, articles } = setup();
    articles.setArticles([
      release({ id: 'demo:1', title: 'A bridge', language: 'en' }),
    ]);

    TestBed.runInInjectionContext(() => press.release(() => 'demo:1'));

    await expect.poll(() => document.title).toContain('A bridge');
  });

  it('only gives away what lies in the folder for the press', async () => {
    const { press, assets } = setup();
    const ready = { status: 'ready', kind: 'image' } as const;
    assets.setMediaAssets([
      mediaAssetMother.build({ ...ready, id: 'demo:1', folder: 'Press' }),
      mediaAssetMother.build({ ...ready, id: 'demo:2', folder: 'Banners' }),
    ]);

    const pictures = TestBed.runInInjectionContext(() =>
      press.pictures('Press'),
    );

    await expect
      .poll(() => pictures.value()?.items.map(({ id }) => id))
      .toEqual(['demo:1']);
  });

  const release = (changes: Parameters<typeof articleMother.build>[0]) =>
    articleMother.build({
      kind: 'press-release',
      status: 'published',
      ...changes,
    });

  function setup() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideArticleRepositoryFake(),
        provideMediaAssetRepositoryFake(),
      ],
    });
    return {
      press: TestBed.inject(Press),
      articles: TestBed.inject(ArticleRepositoryFake),
      assets: TestBed.inject(MediaAssetRepositoryFake),
    };
  }
});

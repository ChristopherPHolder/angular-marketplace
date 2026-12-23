import { TestBed } from '@angular/core/testing';
import { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Picture } from '@marketplace/core/media/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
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
import { MediaStore, hasOriginal } from './media-store';

const before = picture('/before.svg');
const after = picture('/after.webp');

describe(MediaStore, () => {
  it('shows what can be used, and everything when somebody asks', async () => {
    const { names } = setup();

    await expect.poll(names({})).toEqual(['pier.svg', 'boat.svg']);
    await expect
      .poll(names({ filters: { status: 'ready,archived' } }))
      .toEqual(['pier.svg', 'boat.svg', 'old.svg']);
    await expect
      .poll(names({ filters: { folder: 'Banners' } }))
      .toEqual(['boat.svg']);
    await expect.poll(names({ text: 'pier' })).toEqual(['pier.svg']);
  });

  it('counts what is in each folder, without what was put away', async () => {
    const { store } = setup();
    const folders = TestBed.runInInjectionContext(() => store.folders());

    await expect
      .poll(() => folders.value())
      .toEqual([
        { name: 'Banners', count: 1 },
        { name: 'Products', count: 1 },
      ]);
  });

  it('keeps the first picture, however often somebody changes it', async () => {
    const { store, fake } = setup();
    const edited = { picture: after, name: 'pier.webp', bytes: 10 };

    const once = await store.replace(await fake.get('demo:1'), edited);
    const twice = await store.replace(once, {
      ...edited,
      picture: picture('/again.webp'),
    });

    expect(once).toMatchObject({ picture: after, original: before, bytes: 10 });
    expect(twice.original).toEqual(before);
    expect(hasOriginal(twice)).toBe(true);
    expect(hasOriginal({ ...twice, picture: before })).toBe(false);
  });

  it('puts a copy beside it, with its description', async () => {
    const { store, fake, names } = setup();
    const shown = names({});
    await expect.poll(shown).toHaveLength(2);

    await store.addCopy(await fake.get('demo:1'), {
      picture: after,
      name: 'pier-square.webp',
      bytes: 10,
    });

    await expect.poll(shown).toHaveLength(3);
    expect(fake.getMediaAssets()).toContainEqual(
      expect.objectContaining({
        name: 'pier-square.webp',
        alt: 'The pier',
        ownerId: 'demo:7',
        status: 'ready',
      }),
    );
  });

  it('changes several at once and shows it', async () => {
    const { store, names } = setup();
    const banners = names({ filters: { folder: 'Banners' } });
    await expect.poll(banners).toHaveLength(1);

    await store.changeAll(['demo:1'], { folder: 'Banners' });

    await expect.poll(banners).toHaveLength(2);
  });

  it('finds the articles a file is in', async () => {
    const { fake, store } = setup();
    const file = await fake.get('demo:1');
    TestBed.inject(ArticleRepositoryFake).setArticles([
      articleMother.build({
        id: 'demo:10',
        body: [{ kind: 'picture', picture: picture(file.address) }] as never,
      }),
      articleMother.build({ id: 'demo:11', body: [], picture: undefined }),
    ]);

    const found = TestBed.runInInjectionContext(() =>
      store.articlesWith(() => file),
    );

    await expect
      .poll(() => found.value()?.map(({ id }) => id))
      .toEqual(['demo:10']);
  });

  function setup() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSignedInUser({ id: 'demo:7', name: 'Edda', permissions: [] }),
        provideArticleRepositoryFake(),
        provideMediaAssetRepositoryFake(),
      ],
    });
    const fake = TestBed.inject(MediaAssetRepositoryFake);
    const file = (number: number, name: string, folder: string) =>
      mediaAssetMother.build({
        id: `demo:${number}`,
        name,
        folder,
        kind: 'image',
        status: 'ready',
        tags: [],
        alt: 'The pier',
        picture: before,
        address: `/${name}`,
        original: undefined,
        uploadedAt: `2026-01-0${9 - number}T00:00:00.000Z`,
      });
    fake.setMediaAssets([
      file(1, 'pier.svg', 'Products'),
      { ...file(2, 'boat.svg', 'Banners'), alt: 'A boat' },
      { ...file(3, 'old.svg', 'Products'), alt: 'A bench', status: 'archived' },
    ]);
    const store = TestBed.inject(MediaStore);
    return {
      fake,
      store,
      names: (request: ListRequest) => {
        const page = TestBed.runInInjectionContext(() =>
          store.files(() => request),
        );
        return () => page.value()?.items.map(({ name }) => name);
      },
    };
  }
});

function picture(src: string): Picture {
  return { src, alt: '', width: 40, height: 30 };
}

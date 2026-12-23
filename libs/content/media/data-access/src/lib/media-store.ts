import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import {
  ListRequest,
  Page,
  reloadOn,
  wholeList,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Picture } from '@marketplace/core/media/util';
import { Session } from '@marketplace/core/session/util';
import { ArticleRepository } from '@marketplace/entities/article/data-access';
import { Article } from '@marketplace/entities/article/model';
import {
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';
import {
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';

export const FILES_ON_A_PAGE = 24;
/** To count folders, and to look where a file is. More would take too long. */
const MOST = 1000;
/** What was put away or refused only shows up when somebody asks for it. */
const IN_USE = 'ready,processing';

export interface MediaFolder {
  readonly name: string;
  readonly count: number;
}

/** Another picture in the place of one, or beside it. */
export interface EditedPicture {
  readonly picture: Picture;
  readonly bytes: number;
  readonly name: string;
}

/** The files a market shows, and everything somebody does with them. */
@Service()
export class MediaStore {
  private readonly repository = inject(MediaAssetRepository);
  private readonly loader = inject(MediaAssetLoader);
  private readonly articles = inject(ArticleRepository);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  /** One more after every change, so that whoever shows files loads them again. */
  private readonly changes = signal(0);

  files(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<MediaAsset> | undefined> {
    return this.follow(
      this.loader.list(() => {
        const { filters, ...others } = request();
        return {
          pageSize: FILES_ON_A_PAGE,
          ...others,
          filters: { status: IN_USE, ...filters },
        };
      }),
    );
  }

  file(id: () => string | undefined): ResourceRef<MediaAsset | undefined> {
    return this.follow(this.loader.one(id));
  }

  /** Articles with this file in them, so that nobody removes what is in use. */
  articlesWith(
    file: () => MediaAsset | undefined,
  ): ResourceRef<readonly Article[] | undefined> {
    return resource({
      params: () => file()?.address.split('#')[0],
      loader: async ({ params: address }) => {
        const all = await wholeList((ask) => this.articles.list(ask), MOST);
        // As it stands in the text of an article.
        const written = JSON.stringify(address).slice(1, -1);
        return all.filter((article) =>
          JSON.stringify(article).includes(written),
        );
      },
    });
  }

  /** With how much is in them, by name. */
  folders(): ResourceRef<readonly MediaFolder[] | undefined> {
    const { market } = this.market.configuration();
    return this.follow(
      resource({
        id: `media-folders:${market}`,
        loader: async (): Promise<readonly MediaFolder[]> => {
          const all = await wholeList(
            (ask) =>
              this.repository.list({ ...ask, filters: { status: IN_USE } }),
            MOST,
          );
          const counts = new Map<string, number>();
          for (const { folder } of all) {
            counts.set(folder, (counts.get(folder) ?? 0) + 1);
          }
          return [...counts]
            .map(([name, count]) => ({ name, count }))
            .sort((one, other) => one.name.localeCompare(other.name));
        },
      }),
    );
  }

  /** A file that was just uploaded. The upload checked it already, so it is ready. */
  async add(
    { picture, name, bytes }: EditedPicture,
    folder: string,
  ): Promise<MediaAsset> {
    return this.andRefresh(
      this.repository.create({
        name,
        kind: 'image',
        picture,
        bytes,
        folder,
        tags: [],
        ...(picture.alt && { alt: picture.alt }),
        ownerId: this.userId(),
        status: 'ready',
      }),
    );
  }

  change(id: string, changes: Partial<MediaAssetDraft>): Promise<MediaAsset> {
    return this.andRefresh(this.repository.change(id, changes));
  }

  /** One after the other, so that whatever worked stays when one is refused. */
  async changeAll(
    ids: readonly string[],
    changes: Partial<MediaAssetDraft>,
  ): Promise<void> {
    try {
      for (const id of ids) await this.repository.change(id, changes);
    } finally {
      this.refresh();
    }
  }

  async remove(id: string): Promise<void> {
    await this.andRefresh(this.repository.remove(id));
  }

  /** Everybody who shows this file sees the new picture. The first one is kept. */
  replace(
    { id, picture, original }: MediaAsset,
    edited: EditedPicture,
  ): Promise<MediaAsset> {
    return this.change(id, {
      ...edited,
      ...(!original && picture && { original: picture }),
    });
  }

  /** Beside the other one, in the same folder. */
  addCopy(
    { folder, tags, alt, credit }: MediaAsset,
    { picture, name, bytes }: EditedPicture,
  ): Promise<MediaAsset> {
    return this.andRefresh(
      this.repository.create({
        name,
        kind: 'image',
        picture,
        bytes,
        folder,
        tags,
        ...(alt && { alt }),
        ...(credit && { credit }),
        ownerId: this.userId(),
        status: 'ready',
      }),
    );
  }

  private userId(): string {
    const id = this.session.user()?.id;
    if (!id) throw new Error('Only somebody who is signed in adds files');
    return id;
  }

  private follow<R extends ResourceRef<unknown>>(shown: R): R {
    return reloadOn(shown, () => this.changes());
  }

  private async andRefresh<T>(change: Promise<T>): Promise<T> {
    const result = await change;
    this.refresh();
    return result;
  }

  private refresh(): void {
    this.changes.update((count) => count + 1);
  }
}

/** Whether there is an earlier picture to go back to. */
export const hasOriginal = ({ picture, original }: MediaAsset): boolean =>
  Boolean(original) && original?.src !== picture?.src;

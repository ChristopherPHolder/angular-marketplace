import { ResourceRef, Service, inject, signal } from '@angular/core';
import {
  Page,
  SharedLoads,
  firstOf,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { CommentRepository } from '@marketplace/entities/comment/data-access';
import { Comment } from '@marketplace/entities/comment/model';

export interface CommentsRequest {
  readonly guideId: string;
  /** How many at most. */
  readonly count: number;
  readonly newestFirst?: boolean;
}

/** What people write below a guide. */
@Service()
export class GuideCommentsStore {
  private readonly loads = inject(SharedLoads);
  private readonly market = inject(MarketStore);
  private readonly repository = inject(CommentRepository);
  private readonly session = inject(Session);
  private readonly version = signal(0);

  /** Loads again when somebody wrote or deleted one here. */
  list(
    request: () => CommentsRequest | undefined,
  ): ResourceRef<Page<Comment> | undefined> {
    const found = this.loads.follow(() => {
      const wanted = request();
      if (!wanted) return undefined;
      const { market } = this.market.configuration();
      const asked = {
        filters: { guideId: wanted.guideId, status: 'published' },
        sort: wanted.newestFirst ? '-writtenAt' : 'writtenAt',
      };
      return {
        id: `guide-comments:${market}:${JSON.stringify(wanted)}`,
        loader: () =>
          firstOf(
            (page) => this.repository.list({ ...asked, ...page }),
            wanted.count,
          ),
      };
    });
    return reloadOn(found, this.version);
  }

  /** Only signed-in people can. The server puts their name on it. */
  async write(guideId: string, text: string): Promise<Comment> {
    const authorId = this.session.user()?.id;
    if (!authorId) throw new Error('Nobody is signed in');
    const written = await this.repository.create({
      guideId,
      authorId,
      text: text.trim(),
    });
    this.refresh();
    return written;
  }

  async remove(id: string): Promise<void> {
    await this.repository.remove(id);
    this.refresh();
  }

  private refresh(): void {
    this.version.update((version) => version + 1);
  }
}

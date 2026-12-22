import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';

/** What buyers say afterwards. */
@Service()
export class ReviewsStore {
  private readonly reviewsLoader = inject(ReviewLoader);
  private readonly repository = inject(ReviewRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Reviews, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Review> | undefined> {
    return this.reviewsLoader.list(() => {
      this.version();
      const asked = request();
      return asked && { ...asked };
    });
  }

  one(id: () => string | undefined): ResourceRef<Review | undefined> {
    return this.reviewsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async write(draft: ReviewDraft): Promise<Review> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'review.posted',
      text: 'New review: {what}',
      values: { what: created.title },
    });
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<ReviewDraft>): Promise<Review> {
    const review = await this.repository.change(id, changes);
    this.refresh();
    return review;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}

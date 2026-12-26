import {
  DestroyRef,
  ResourceRef,
  Service,
  computed,
  inject,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import { Session } from '@marketplace/core/session/util';
import {
  NotificationLoader,
  NotificationRepository,
} from '@marketplace/entities/notification/data-access';
import {
  Notification,
  NotificationDraft,
} from '@marketplace/entities/notification/model';

/** What the market has to say to whoever is signed in. */
@Service()
export class InboxStore extends KindStore<Notification, NotificationDraft> {
  protected readonly domain = 'communication/inbox';
  protected readonly loader = inject(NotificationLoader);
  protected readonly repository = inject(NotificationRepository);
  protected override readonly moves = ['read', 'archived'] as const;
  private readonly changes = inject(LiveChanges);
  private readonly session = inject(Session);
  private readonly ownId = computed(() => this.session.user()?.id);

  /**
   * Only their own, also for staff, who may see what others were told. Loads
   * again when a new one comes in, and nothing for visitors.
   */
  override list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    const found = super.list(() => {
      const [asked, recipientId] = [request(), this.ownId()];
      return asked && recipientId
        ? { ...asked, filters: { ...asked.filters, recipientId } }
        : undefined;
    });
    const stop = this.changes.listen(
      ({ kind }) => kind === 'notification',
      () => found.reload(),
    );
    inject(DestroyRef).onDestroy(stop);
    return found;
  }

  /** The lists load again once, and not after each of them. */
  async readAll(all: readonly Notification[]): Promise<void> {
    try {
      await Promise.all(
        all.map(({ id }) => this.repository.change(id, { status: 'read' })),
      );
    } finally {
      this.refresh();
    }
  }
}

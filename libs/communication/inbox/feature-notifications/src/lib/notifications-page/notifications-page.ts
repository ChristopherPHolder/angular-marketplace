import {
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { InboxStore } from '@marketplace/communication/inbox/data-access';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Notification,
  notificationsByTime,
} from '@marketplace/entities/notification/model';
import { NotificationRow } from '../notification-row/notification-row';

const AT_ONCE = 20;
/** Nobody has more new ones than the server gives at a time. */
const MOST = 100;

/** What happened while somebody was away, and what comes in while they look. */
@Component({
  selector: 'communication-notifications-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    NotificationRow,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    TextPipe,
  ],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.scss',
})
export class NotificationsPage {
  private readonly store = inject(InboxStore);
  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status'],
  });
  protected readonly isOnlyNew = computed(
    () => this.address.filters().status === 'unread',
  );
  private readonly shownCount = signal(AT_ONCE);

  protected readonly list = keepShowing(
    this.store.list(() => ({
      sort: '-sentAt',
      pageSize: this.shownCount(),
      filters: { status: this.isOnlyNew() ? 'unread' : 'unread,read' },
    })),
  );
  private readonly unread = this.store.list(() => ({
    sort: '-sentAt',
    pageSize: MOST,
    filters: { status: 'unread' },
  }));
  protected readonly unreadCount = computed(() =>
    this.unread.hasValue() ? this.unread.value().total : 0,
  );
  protected readonly hasMore = computed(
    () => this.list.hasValue() && this.list.value().total > this.shownCount(),
  );

  /** Those put away stay in their place until the page is left, with a way back. */
  protected readonly away = signal<readonly Notification[]>([]);
  protected readonly awayIds = computed(
    () => new Set(this.away().map(({ id }) => id)),
  );
  protected readonly times = computed(() => {
    if (!this.list.hasValue()) return undefined;
    const others = this.list
      .value()
      .items.filter(({ id }) => !this.awayIds().has(id));
    return notificationsByTime([...others, ...this.away()]);
  });

  protected readonly work = new Attempt();
  /** Only what comes in later slides in, not the whole page. */
  protected readonly isShown = signal(false);

  constructor() {
    describePage(() => ({ title: 'Notifications', isPrivate: true }));
    // It comes into the list in front of them.
    const loud = inject(Notifications).keepQuiet(() => true);
    inject(DestroyRef).onDestroy(loud);
    effect((onCleanup) => {
      if (!this.list.hasValue()) return;
      const shown = setTimeout(() => this.isShown.set(true));
      onCleanup(() => clearTimeout(shown));
    });
    effect(() => {
      this.isOnlyNew();
      untracked(() => {
        this.shownCount.set(AT_ONCE);
        this.away.set([]);
      });
    });
  }

  protected showMore(): void {
    this.shownCount.update((count) => count + AT_ONCE);
  }

  protected read(one: Notification): void {
    if (one.status !== 'unread') return;
    void this.work.run(() => this.store.move(one, 'read'));
  }

  protected readAll(): void {
    const all = this.unread.hasValue() ? this.unread.value().items : [];
    void this.work.run(() => this.store.readAll(all));
  }

  protected async putAway(one: Notification): Promise<void> {
    this.away.update((away) => [...away, one]);
    if (!(await this.work.run(() => this.store.move(one, 'archived'))))
      this.showAgain(one);
  }

  protected async takeBack(one: Notification): Promise<void> {
    if (await this.work.run(() => this.store.move(one, 'read')))
      this.showAgain(one);
  }

  private showAgain({ id }: Notification): void {
    this.away.update((away) => away.filter((one) => one.id !== id));
  }
}

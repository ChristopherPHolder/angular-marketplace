import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { injectRemembered } from '@marketplace/core/storage/util';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Select } from '@marketplace/design-system/select';
import {
  Shortcut,
  ShortcutList,
  Shortcuts,
} from '@marketplace/design-system/shortcuts';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SplitView } from '@marketplace/design-system/split-view';
import { Switch } from '@marketplace/design-system/switch';
import {
  HeldDecisions,
  ListingDecision,
  ModerationStore,
  ReviewDesk,
} from '@marketplace/operations/moderation/data-access';
import { HOUSE_RULES_DEFAULTS } from '@marketplace/operations/moderation/util';
import { LastDecision } from '../last-decision/last-decision';
import { ListingCheck } from '../listing-check/listing-check';
import {
  WaitingShown,
  WaitingSort,
  arrangeWaiting,
  readWaiting,
} from '../waiting';
import { WaitingList } from '../waiting-list/waiting-list';

/** What a key does, as a button for people without keys. */
interface Move {
  readonly label: string;
  readonly icon: IconName;
  readonly isOff: boolean;
  readonly run: () => void;
}

/** Enough for hours. The next ones come when these are done. */
const AT_ONCE = 100;

/**
 * The desk of whoever checks listings: what waits on one side, the open one on
 * the other. After a decision the next one opens, so nobody needs the mouse.
 */
@Component({
  selector: 'operations-review-queue-page',
  imports: [
    Button,
    EmptyState,
    Icon,
    LastDecision,
    Link,
    ListEmpty,
    ListingCheck,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Select,
    ShortcutList,
    Shortcuts,
    Slot,
    SplitView,
    Switch,
    TextPipe,
    WaitingList,
  ],
  providers: [HeldDecisions, ReviewDesk],
  templateUrl: './review-queue-page.html',
  styleUrl: './review-queue-page.scss',
})
export class ReviewQueuePage {
  private readonly store = inject(ModerationStore);
  private readonly held = inject(HeldDecisions);
  private readonly desk = inject(ReviewDesk);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly address = injectAddressValues(() => ({
    listing: '',
    show: 'all',
    sort: 'waiting',
  }));
  protected readonly view = this.address.values;
  protected readonly queue = this.store.queue(() => ({ pageSize: AT_ONCE }));
  private readonly savedRules = this.store.rules();
  protected readonly rules = computed(() =>
    this.savedRules.hasValue() ? this.savedRules.value() : HOUSE_RULES_DEFAULTS,
  );
  protected readonly canDecide = computed(() =>
    this.permissions.can('operations.moderation.manage'),
  );

  /** Without what was decided here, also while that is on its way. */
  private readonly all = computed(() => {
    const done = new Set(this.held.done().map(({ listing }) => listing.id));
    const items = this.queue.hasValue() ? this.queue.value().items : [];
    return readWaiting(
      items.filter(({ id }) => !done.has(id)),
      this.rules(),
      this.desk.desk(),
    );
  });
  protected readonly waiting = computed(() =>
    arrangeWaiting(
      this.all(),
      this.view().show as WaitingShown,
      this.view().sort as WaitingSort,
    ),
  );
  /** More than what is loaded, if there is more. */
  protected readonly total = computed(() => {
    const loaded = this.queue.hasValue() ? this.queue.value() : undefined;
    const isDone = (loaded?.items.length ?? 0) - this.all().length;
    return Math.max(0, (loaded?.total ?? 0) - isDone);
  });
  /** In what is shown. -1 for one that isn't. */
  private readonly position = computed(() =>
    this.waiting().findIndex(
      ({ listing }) => listing.id === this.view().listing,
    ),
  );
  protected readonly doneCount = computed(() => this.held.done().length);

  private readonly fromQueue = computed(
    () =>
      this.all().find(({ listing }) => listing.id === this.view().listing)
        ?.listing,
  );
  /** Somebody can also come here with a link to one that doesn't wait. */
  protected readonly elsewhere = this.store.one(() => {
    const id = this.view().listing;
    const isLoaded = this.queue.hasValue() || this.queue.error();
    return id && isLoaded && !this.fromQueue() ? id : undefined;
  });
  protected readonly open = computed(
    () =>
      this.fromQueue() ??
      (this.view().listing && this.elsewhere.hasValue()
        ? this.elsewhere.value()
        : undefined),
  );
  private readonly check = viewChild(ListingCheck);

  protected readonly keysOff = injectRemembered(
    'moderation-keys-off',
    (stored) => stored === true,
  );
  protected readonly shortcuts = computed((): readonly Shortcut[] => {
    const looking = [
      { key: 'j', label: 'Next', run: () => this.move(1) },
      { key: 'k', label: 'Previous', run: () => this.move(-1) },
      { key: 'o', label: 'Large pictures', run: () => this.check()?.enlarge() },
    ];
    const deciding = [
      { key: 'a', label: 'Let it go live', run: () => this.check()?.approve() },
      { key: 'r', label: 'Send it back', run: () => this.check()?.sendBack() },
      { key: 'z', label: 'Take it back', run: () => this.undo() },
    ];
    return [...looking, ...(this.canDecide() ? deciding : [])].map((one) => ({
      ...one,
      label: this.texts.text(one.label),
    }));
  });

  protected readonly moves = computed((): readonly Move[] => {
    const at = this.position();
    const undo: Move = {
      label: 'Take it back',
      icon: 'returns',
      isOff: !this.held.latest(),
      run: () => this.undo(),
    };
    return [
      {
        label: 'Previous',
        icon: 'chevron-left',
        isOff: at <= 0,
        run: () => this.move(-1),
      },
      {
        label: 'Large pictures',
        icon: 'zoom-in',
        isOff: !this.open()?.pictures.length,
        run: () => this.check()?.enlarge(),
      },
      ...(this.canDecide() ? [undo] : []),
      {
        label: 'Next',
        icon: 'chevron-right',
        isOff: at >= this.waiting().length - 1,
        run: () => this.move(1),
      },
    ];
  });

  constructor() {
    // Others only have to know about it while there is something to decide.
    this.desk.follow(
      computed(() => {
        const { id, status } = this.open() ?? {};
        return status === 'review' ? id : undefined;
      }),
    );
  }

  protected change(changes: { show?: string; sort?: string }): void {
    this.address.change(changes);
  }

  protected show(listing: string): void {
    this.address.change({ listing });
  }

  protected move(by: number): void {
    const at = this.position();
    const next = this.waiting()[at < 0 ? 0 : at + by];
    if (!next) return;
    this.show(next.listing.id);
    this.bringIntoView(next.listing.id);
  }

  protected decide(decision: ListingDecision): void {
    const listing = this.open();
    if (!listing) return;
    const all = this.waiting();
    const at = all.findIndex((one) => one.listing.id === listing.id);
    const next =
      all[at + 1] ?? all.find((one) => one.listing.id !== listing.id);
    this.held.hold(listing, decision);
    this.show(next?.listing.id ?? '');
    if (next) this.bringIntoView(next.listing.id);
    // What is loaded is nearly used up, but there is more.
    if (all.length <= 2 && this.total() > all.length) this.queue.reload();
  }

  private undo(): void {
    const listing = this.held.takeBack();
    if (listing) this.show(listing.id);
  }

  private bringIntoView(id: string): void {
    afterNextRender(
      () => {
        const lines =
          this.host.nativeElement.querySelectorAll<HTMLElement>(
            '[data-listing]',
          );
        [...lines]
          .find(({ dataset }) => dataset['listing'] === id)
          ?.scrollIntoView?.({ block: 'nearest' });
      },
      { injector: this.injector },
    );
  }
}

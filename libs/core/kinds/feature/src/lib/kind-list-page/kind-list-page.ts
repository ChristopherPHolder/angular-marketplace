import { Component, computed, inject, signal } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCollection, KindWays } from '@marketplace/core/kinds/ui';
import { filtersOf, ordersOf } from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  ListAddress,
  injectListAddress,
} from '@marketplace/core/navigation/data-access';
import { sharedSteps } from '@marketplace/core/processes/util';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { KindTable } from '../kind-table/kind-table';
import {
  describeOpenPage,
  injectOpenPage,
  listsOf,
  viewsOf,
} from '../open-page';
import { ListPage } from '../pages';

/** Many of one kind: to browse as cards, or to work through as a table. */
@Component({
  selector: 'core-kind-list-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    KindCollection,
    KindTable,
    KindWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './kind-list-page.html',
})
export class KindListPage {
  protected readonly open = injectOpenPage<ListPage>();
  private readonly texts = inject(Texts);
  private readonly store = this.open.store;

  protected readonly views = viewsOf(this.open.page, this.open.about);
  protected readonly kind = this.views.kind;
  protected readonly link = this.open.linkFor(this.views);
  protected readonly asCards = this.open.page.asCards ?? false;

  protected readonly orders = ordersOf(this.kind);
  protected readonly fields = filtersOf(this.kind, this.open.page.always)
    // Visitors only ever get what is public, so there is nothing to choose.
    .filter(({ name }) => !(this.asCards && name === 'status'))
    .map(
      ({ name, label, options = [] }): ListFilter => ({
        name,
        label,
        options,
        isMain: name === 'status',
      }),
    );
  protected readonly address = injectListAddress({
    sort: this.orders[0]?.value ?? this.kind.sort,
    filters: this.fields.map(({ name }) => name),
    always: this.open.page.always,
    ...(this.asCards && { pageSize: 24 }),
  });
  protected readonly list = keepShowing(
    listsOf(this.store, this.open.page.all)(this.address.request),
  );
  /** In the language of the market, for texts with their name in it. */
  protected readonly things = computed(() => ({
    things: this.texts.inSentence(this.kind.labelMany),
  }));

  /** Things to do with several at once. */
  private readonly isOwn = !this.open.page.all && !this.asCards;
  private readonly canMove =
    this.isOwn && !this.open.about.oneByOne && Boolean(this.store.canMove);
  protected readonly canRemove = this.isOwn && !this.kind.isRecord;
  protected readonly canChoose =
    this.canMove || (this.canRemove && Boolean(this.open.permission));
  protected readonly isEditable = computed(
    () => this.canMove && this.open.canManage(),
  );

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  private readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    this.canMove
      ? sharedSteps(this.chosenOnes(), (one) => this.store.steps?.(one) ?? [])
      : [],
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describeOpenPage(this.open);
  }

  protected goTo(page: number): void {
    (this.address as ListAddress<never>).show({ page });
  }

  protected async moveAll(status: string): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps?.(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move?.(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    const isDone = await this.work.run(
      async () => await this.store.remove?.(this.chosen()),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected moveThese(ids: readonly string[], status: string): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecordView, ViewHandlers } from '@marketplace/records/parts/ui';
import { AnyRecord, RecordKeeper } from '@marketplace/records/parts/util';
import { addressOf, injectRecordRoute } from '../record-route';

const ABOUT = 'Every record of this kind.';

/** Every record of one kind, such as all orders. The route says which kind. */
@Component({
  selector: 'records-record-list-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RecordView,
    Slot,
    TextPipe,
  ],
  templateUrl: './record-list-page.html',
  styleUrl: './record-list-page.scss',
})
export class RecordListPage {
  private readonly route = injectRecordRoute();
  private readonly permissions = inject(Permissions);
  private readonly repository = inject(
    this.route.kind.data.repository,
  ) as RecordKeeper<{ readonly id: string; readonly status?: string }>;

  protected readonly data = this.route.kind.data;
  protected readonly views = this.route.kind.views;
  protected readonly entry = this.route.entry;
  protected readonly page = addressOf(this.route.group, this.entry);
  protected readonly others = this.route.group.entries
    .filter((other) => other !== this.entry)
    .map((other) => ({
      label: other.labelMany,
      link: addressOf(this.route.group, other),
    }));

  protected readonly about = ABOUT;
  protected readonly address = injectListAddress({
    sort: this.data.sort,
    filters: this.data.statuses ? ['status'] : [],
  });
  protected readonly list = inject(this.data.loader).list(this.address.request);
  protected readonly orders = [{ value: this.data.sort, label: 'Usual order' }];
  protected readonly fields = this.data.statuses && [
    {
      name: 'status',
      label: 'Status',
      options: this.data.statuses,
      isMain: true,
    },
  ];
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  /** What the ways of looking at them get. Without a status, nothing can be moved on. */
  protected readonly values = computed(() => ({
    [this.views.inputs]: this.list.hasValue()
      ? (this.list.value()?.items ?? [])
      : [],
    link: this.page,
    ...(this.data.statuses && {
      editable: this.permissions.can(
        `records.${this.route.group.domain}.manage`,
      ),
    }),
  }));
  protected readonly handlers: ViewHandlers = this.data.statuses
    ? {
        moved: ({ ids, status }: { ids: readonly string[]; status: string }) =>
          this.move(ids, status),
      }
    : {};

  constructor() {
    describePage(() => ({
      title: this.entry.labelMany,
      description: ABOUT,
      isPrivate: true,
    }));
  }

  protected lineOf(one: AnyRecord): Readonly<Record<string, unknown>> {
    return { [this.views.input]: one, link: `${this.page}/${one.id}` };
  }

  private async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(ids.map((id) => this.repository.change(id, { status }))),
    );
    this.list.reload();
  }
}

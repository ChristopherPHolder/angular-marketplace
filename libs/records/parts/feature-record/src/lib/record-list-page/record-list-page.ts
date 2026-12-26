import { Component, computed, inject } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  KindRow,
  KindWays,
  Moved,
  ThingsPipe,
} from '@marketplace/core/kinds/ui';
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
import { addressOf, injectRecordRoute } from '../record-route';

const ABOUT = 'Every record of this kind.';

/** Every record of one kind, such as all orders. The route says which kind. */
@Component({
  selector: 'records-record-list-page',
  imports: [
    Alert,
    ErrorMessage,
    KindRow,
    KindWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    ThingsPipe,
  ],
  templateUrl: './record-list-page.html',
  styleUrl: './record-list-page.scss',
})
export class RecordListPage {
  private readonly route = injectRecordRoute();
  private readonly permissions = inject(Permissions);
  private readonly repository = inject(this.route.kind.repository);

  protected readonly kind = this.route.kind.views.kind;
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
    sort: this.kind.sort,
    filters: this.kind.statuses ? ['status'] : [],
  });
  protected readonly list = keepShowing(
    inject(this.route.kind.loader).list(this.address.request),
  );
  protected readonly orders = [{ value: this.kind.sort, label: 'Usual order' }];
  protected readonly fields = this.kind.statuses && [
    {
      name: 'status',
      label: 'Status',
      options: this.kind.statuses,
      isMain: true,
    },
  ];
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  /** Without a status, nothing can be moved on. */
  protected readonly canMove = computed(
    () =>
      Boolean(this.kind.statuses) &&
      this.permissions.can(`records.${this.route.group.domain}.manage`),
  );

  constructor() {
    describePage(() => ({
      title: this.entry.labelMany,
      description: ABOUT,
      isPrivate: true,
    }));
  }

  protected async move({ ids, status }: Moved): Promise<void> {
    await this.work.run(() =>
      Promise.all(ids.map((id) => this.repository.change(id, { status }))),
    );
    this.list.reload();
  }
}

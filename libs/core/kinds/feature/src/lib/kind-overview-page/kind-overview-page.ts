import { Component, computed } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { KindCollection } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PageLinks } from '@marketplace/core/navigation/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  describeOpenPage,
  injectOpenPage,
  listsOf,
  viewsOf,
} from '../open-page';
import { OverviewPage } from '../pages';

/** Where a domain starts: how much there is, the newest, and where to go on. */
@Component({
  selector: 'core-kind-overview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    KindCollection,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageLinks,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './kind-overview-page.html',
  styleUrl: './kind-overview-page.scss',
})
export class KindOverviewPage {
  protected readonly open = injectOpenPage<OverviewPage>();
  private readonly store = this.open.store;
  protected readonly views = viewsOf(this.open.page, this.open.about);
  protected readonly kind = this.views.kind;
  protected readonly link = this.open.linkFor(this.views);
  protected readonly notes = this.open.page.notes ?? [];
  protected readonly view = this.open.isPrivate ? 'row' : 'card';

  protected readonly list = listsOf(
    this.store,
    this.open.page.all,
  )(() => ({
    ...(this.open.page.always && { filters: this.open.page.always }),
    pageSize: 6,
  }));
  /** How many drafts there are is nothing visitors need to know. */
  protected readonly showsFigures = !this.open.about.isOnShow;
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : 0,
  );
  protected readonly counts =
    this.showsFigures && !this.open.page.all
      ? (this.kind.statuses ?? []).slice(0, 4).map(({ value, label }) => ({
          label,
          count: this.store.count?.({ status: value }),
        }))
      : [];

  constructor() {
    describeOpenPage(this.open);
  }
}

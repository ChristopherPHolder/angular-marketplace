import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { USER_ROLE_OPTIONS } from '@marketplace/entities/user/model';
import { UserLabel, UserTitlePipe } from '@marketplace/entities/user/ui';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import {
  RecentMergesOptions,
  readRecentMergesOptions,
} from '../recent-merges-options';

/** Profiles seen or merged lately. */
@Component({
  selector: 'personalization-recent-merges-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
    UserLabel,
    UserTitlePipe,
  ],
  templateUrl: './recent-merges-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class RecentMergesWidget {
  private readonly widget = injectWidget<RecentMergesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProfilesStore);
  protected readonly options = readRecentMergesOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: '-lastSeenAt',
    pageSize: this.options.count,
  }));
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}

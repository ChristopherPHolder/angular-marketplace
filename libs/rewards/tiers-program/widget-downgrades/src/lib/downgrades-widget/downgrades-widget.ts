import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { USER_ROLE_OPTIONS } from '@marketplace/entities/user/model';
import { UserLabel, UserTitlePipe } from '@marketplace/entities/user/ui';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';
import {
  DowngradesOptions,
  readDowngradesOptions,
} from '../downgrades-options';

/** Members who have not been seen for long. */
@Component({
  selector: 'rewards-downgrades-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
    UserLabel,
    UserTitlePipe,
  ],
  templateUrl: './downgrades-widget.html',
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
export class DowngradesWidget {
  private readonly widget = injectWidget<DowngradesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TiersProgramStore);
  protected readonly options = readDowngradesOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: 'lastSeenAt',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}

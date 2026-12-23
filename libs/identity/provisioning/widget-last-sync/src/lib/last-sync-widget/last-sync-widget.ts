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
import { SYNC_RUN_DIRECTION_OPTIONS } from '@marketplace/entities/sync-run/model';
import {
  SyncRunLabel,
  SyncRunTitlePipe,
} from '@marketplace/entities/sync-run/ui';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { LastSyncOptions, readLastSyncOptions } from '../last-sync-options';

/** The latest exchanges with directories. */
@Component({
  selector: 'identity-last-sync-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    SyncRunLabel,
    SyncRunTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './last-sync-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((syncRuns.hasValue() && !syncRuns.value().items.length))`,
  },
})
export class LastSyncWidget {
  private readonly widget = injectWidget<LastSyncOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProvisioningStore);
  protected readonly options = readLastSyncOptions(this.widget.options);
  protected readonly syncRuns = this.store.list(() => ({
    sort: '-startedAt',
    pageSize: this.options.count,
  }));
  protected readonly directionOptions = SYNC_RUN_DIRECTION_OPTIONS;
}

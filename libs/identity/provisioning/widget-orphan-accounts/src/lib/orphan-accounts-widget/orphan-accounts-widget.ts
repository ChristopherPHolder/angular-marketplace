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
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import {
  OrphanAccountsOptions,
  readOrphanAccountsOptions,
} from '../orphan-accounts-options';

/** Invited accounts that nobody took over. */
@Component({
  selector: 'identity-orphan-accounts-widget',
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
  templateUrl: './orphan-accounts-widget.html',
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
export class OrphanAccountsWidget {
  private readonly widget = injectWidget<OrphanAccountsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProvisioningStore);
  protected readonly options = readOrphanAccountsOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: 'joinedAt',
    filters: { status: 'invited' },
    pageSize: this.options.count,
  }));
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}

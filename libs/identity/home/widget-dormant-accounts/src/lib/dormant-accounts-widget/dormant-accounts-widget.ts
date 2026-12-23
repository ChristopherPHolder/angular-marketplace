import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { HomeStore } from '@marketplace/identity/home/data-access';
import {
  DormantAccountsOptions,
  readDormantAccountsOptions,
} from '../dormant-accounts-options';

/** Accounts nobody has used for the longest. */
@Component({
  selector: 'identity-dormant-accounts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './dormant-accounts-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class DormantAccountsWidget {
  private readonly widget = injectWidget<DormantAccountsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readDormantAccountsOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'lastSeenAt',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

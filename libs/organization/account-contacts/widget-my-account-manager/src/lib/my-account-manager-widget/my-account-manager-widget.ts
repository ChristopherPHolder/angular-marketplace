import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import {
  MyAccountManagerOptions,
  readMyAccountManagerOptions,
} from '../my-account-manager-options';

/** The person on our side who looks after the company. */
@Component({
  selector: 'organization-my-account-manager-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './my-account-manager-widget.html',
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
export class MyAccountManagerWidget {
  private readonly widget = injectWidget<MyAccountManagerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountContactsStore);
  protected readonly options = readMyAccountManagerOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

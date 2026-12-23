import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import {
  LinkedAccountsOptions,
  readLinkedAccountsOptions,
} from '../linked-accounts-options';

/** Accounts that look like one person behind many. */
@Component({
  selector: 'trust-safety-linked-accounts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './linked-accounts-widget.html',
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
export class LinkedAccountsWidget {
  private readonly widget = injectWidget<LinkedAccountsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountRiskStore);
  protected readonly options = readLinkedAccountsOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: '-joinedAt',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.users.hasValue() ? (this.users.value()?.items ?? []) : [];
    const fitting = all.filter(({ verified }) => !verified);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}

import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApiKeyRow } from '@marketplace/entities/api-key/ui';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import {
  UnownedAccountsOptions,
  readUnownedAccountsOptions,
} from '../unowned-accounts-options';

/** Keys that nobody answers for. */
@Component({
  selector: 'identity-unowned-accounts-widget',
  imports: [
    ApiKeyRow,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unowned-accounts-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apiKeys.hasValue() && !apiKeys.value().items.length))`,
  },
})
export class UnownedAccountsWidget {
  private readonly widget = injectWidget<UnownedAccountsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ServiceAccountsStore);
  protected readonly options = readUnownedAccountsOptions(this.widget.options);
  protected readonly apiKeys = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.apiKeys.hasValue()
      ? (this.apiKeys.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ ownerId }) => !ownerId);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}

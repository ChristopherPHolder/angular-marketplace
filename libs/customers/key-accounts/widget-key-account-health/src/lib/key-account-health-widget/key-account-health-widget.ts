import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { KeyAccountsStore } from '@marketplace/customers/key-accounts/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyRow } from '@marketplace/entities/company/ui';
import {
  KeyAccountHealthOptions,
  readKeyAccountHealthOptions,
} from '../key-account-health-options';

/** The companies that buy the most attention, and how things stand. */
@Component({
  selector: 'customers-key-account-health-widget',
  imports: [
    Arrangement,
    CompanyRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './key-account-health-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((companies.hasValue() && !companies.value().items.length))`,
  },
})
export class KeyAccountHealthWidget {
  private readonly widget = injectWidget<KeyAccountHealthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(KeyAccountsStore);
  protected readonly options = readKeyAccountHealthOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    sort: '-since',
    pageSize: this.options.count,
  }));
}

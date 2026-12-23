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
import { API_KEY_MODE_OPTIONS } from '@marketplace/entities/api-key/model';
import { ApiKeyLabel, ApiKeyTitlePipe } from '@marketplace/entities/api-key/ui';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import { LastUsedOptions, readLastUsedOptions } from '../last-used-options';

/** Keys by when they were last used. */
@Component({
  selector: 'identity-last-used-widget',
  imports: [
    ApiKeyLabel,
    ApiKeyTitlePipe,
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
  ],
  templateUrl: './last-used-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apiKeys.hasValue() && !apiKeys.value().items.length))`,
  },
})
export class LastUsedWidget {
  private readonly widget = injectWidget<LastUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ServiceAccountsStore);
  protected readonly options = readLastUsedOptions(this.widget.options);
  protected readonly apiKeys = this.store.list(() => ({
    sort: '-lastUsedAt',
    pageSize: this.options.count,
  }));
  protected readonly modeOptions = API_KEY_MODE_OPTIONS;
}

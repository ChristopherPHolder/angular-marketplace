import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  CategoryLabel,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import {
  PolicyGapsOptions,
  readPolicyGapsOptions,
} from '../policy-gaps-options';

/** Hidden categories that may have no return rules. */
@Component({
  selector: 'returns-center-policy-gaps-widget',
  imports: [
    CategoryLabel,
    CategoryTitlePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './policy-gaps-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !categories.value().items.length))`,
  },
})
export class PolicyGapsWidget {
  private readonly widget = injectWidget<PolicyGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PoliciesStore);
  protected readonly options = readPolicyGapsOptions(this.widget.options);
  protected readonly categories = this.store.categories(() => ({
    sort: 'name',
    filters: { status: 'hidden' },
    pageSize: this.options.count,
  }));
}

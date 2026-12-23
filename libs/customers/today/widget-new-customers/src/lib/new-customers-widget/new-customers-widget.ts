import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TodayStore } from '@marketplace/customers/today/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserCard, UserRow } from '@marketplace/entities/user/ui';
import {
  NewCustomersOptions,
  readNewCustomersOptions,
} from '../new-customers-options';

/** Who joined last. */
@Component({
  selector: 'customers-new-customers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserCard,
    UserRow,
  ],
  templateUrl: './new-customers-widget.html',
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
export class NewCustomersWidget {
  private readonly widget = injectWidget<NewCustomersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TodayStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readNewCustomersOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: '-joinedAt',
    pageSize: this.options.count,
  }));
}

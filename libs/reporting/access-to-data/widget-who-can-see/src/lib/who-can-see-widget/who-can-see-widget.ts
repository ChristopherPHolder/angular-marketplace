import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RoleLabel, RoleTitlePipe } from '@marketplace/entities/role/ui';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { WhoCanSeeOptions, readWhoCanSeeOptions } from '../who-can-see-options';

/** Roles that open reports. */
@Component({
  selector: 'reporting-who-can-see-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    RoleLabel,
    RoleTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './who-can-see-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((roles.hasValue() && !roles.value().items.length))`,
  },
})
export class WhoCanSeeWidget {
  private readonly widget = injectWidget<WhoCanSeeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccessToDataStore);
  protected readonly options = readWhoCanSeeOptions(this.widget.options);
  protected readonly roles = this.store.list(() => ({
    sort: 'name',
    pageSize: this.options.count,
  }));
}

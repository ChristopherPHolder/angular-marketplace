import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RoleLabel, RoleTitlePipe } from '@marketplace/entities/role/ui';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import { WideRolesOptions, readWideRolesOptions } from '../wide-roles-options';

/** Roles that may touch sensitive things. */
@Component({
  selector: 'identity-wide-roles-widget',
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
  templateUrl: './wide-roles-widget.html',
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
export class WideRolesWidget {
  private readonly widget = injectWidget<WideRolesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RoleCatalogStore);
  protected readonly options = readWideRolesOptions(this.widget.options);
  protected readonly roles = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.roles.hasValue() ? (this.roles.value()?.items ?? []) : [];
    const fitting = all.filter(({ sensitive }) => sensitive);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}

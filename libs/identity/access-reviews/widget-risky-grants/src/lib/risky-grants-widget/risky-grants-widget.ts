import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { RoleLabel, RoleTitlePipe } from '@marketplace/entities/role/ui';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';
import {
  RiskyGrantsOptions,
  readRiskyGrantsOptions,
} from '../risky-grants-options';

/** Active roles that need a second look. */
@Component({
  selector: 'identity-risky-grants-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    RoleLabel,
    RoleTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './risky-grants-widget.html',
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
export class RiskyGrantsWidget {
  private readonly widget = injectWidget<RiskyGrantsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccessReviewsStore);
  protected readonly options = readRiskyGrantsOptions(this.widget.options);
  protected readonly roles = this.store.roles(() => ({
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

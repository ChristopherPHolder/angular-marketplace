import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoleRow } from '@marketplace/entities/role/ui';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import {
  AccessChangesOptions,
  readAccessChangesOptions,
} from '../access-changes-options';

/** Roles about to change who sees what. */
@Component({
  selector: 'reporting-access-changes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RoleRow,
    TextPipe,
  ],
  templateUrl: './access-changes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((roles.hasValue() && !roles.value().items.length))`,
  },
})
export class AccessChangesWidget {
  private readonly widget = injectWidget<AccessChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccessToDataStore);
  protected readonly options = readAccessChangesOptions(this.widget.options);
  protected readonly roles = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import {
  RecentChangesOptions,
  readRecentChangesOptions,
} from '../recent-changes-options';

/** Policies on access that are being changed. */
@Component({
  selector: 'identity-recent-changes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PolicyRow,
    TextPipe,
  ],
  templateUrl: './recent-changes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class RecentChangesWidget {
  private readonly widget = injectWidget<RecentChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RoleCatalogStore);
  protected readonly options = readRecentChangesOptions(this.widget.options);
  protected readonly policies = this.store.policies(() => ({
    sort: 'reviewAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyCard } from '@marketplace/entities/company/ui';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';
import {
  RecentAppointmentsOptions,
  readRecentAppointmentsOptions,
} from '../recent-appointments-options';

/** Companies that lately got their own administrator. */
@Component({
  selector: 'identity-recent-appointments-widget',
  imports: [
    Arrangement,
    CompanyCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './recent-appointments-widget.html',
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
export class RecentAppointmentsWidget {
  private readonly widget = injectWidget<RecentAppointmentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DelegatedAdminStore);
  protected readonly options = readRecentAppointmentsOptions(
    this.widget.options,
  );
  protected readonly companies = this.store.list(() => ({
    sort: '-since',
    pageSize: this.options.count,
  }));
}

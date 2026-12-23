import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyCard } from '@marketplace/entities/company/ui';
import { RecruitmentStore } from '@marketplace/seller-relations/recruitment/data-access';
import {
  HotProspectsOptions,
  readHotProspectsOptions,
} from '../hot-prospects-options';

/** Companies worth a call this week. */
@Component({
  selector: 'seller-relations-hot-prospects-widget',
  imports: [
    Arrangement,
    CompanyCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './hot-prospects-widget.html',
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
export class HotProspectsWidget {
  private readonly widget = injectWidget<HotProspectsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RecruitmentStore);
  protected readonly options = readHotProspectsOptions(this.widget.options);
  protected readonly companies = this.store.list(() => ({
    filters: { status: 'prospect' },
    pageSize: this.options.count,
  }));
}

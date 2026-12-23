import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CompanyCard } from '@marketplace/entities/company/ui';
import { EdiStore } from '@marketplace/integrations/edi/data-access';
import {
  PartnerStatusOptions,
  readPartnerStatusOptions,
} from '../partner-status-options';

/** Companies that exchange messages with us. */
@Component({
  selector: 'integrations-partner-status-widget',
  imports: [
    Arrangement,
    CompanyCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './partner-status-widget.html',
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
export class PartnerStatusWidget {
  private readonly widget = injectWidget<PartnerStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EdiStore);
  protected readonly options = readPartnerStatusOptions(this.widget.options);
  protected readonly companies = this.store.companies(() => ({
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

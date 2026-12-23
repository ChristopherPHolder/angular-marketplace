import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PartnerCard } from '@marketplace/entities/partner/ui';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import {
  ProviderRatingsOptions,
  readProviderRatingsOptions,
} from '../provider-ratings-options';

/** Those who help sellers, the busiest first. */
@Component({
  selector: 'seller-relations-provider-ratings-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PartnerCard,
    TextPipe,
  ],
  templateUrl: './provider-ratings-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((partners.hasValue() && !partners.value().items.length))`,
  },
})
export class ProviderRatingsWidget {
  private readonly widget = injectWidget<ProviderRatingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ManagedServicesStore);
  protected readonly options = readProviderRatingsOptions(this.widget.options);
  protected readonly partners = this.store.list(() => ({
    sort: '-orders',
    pageSize: this.options.count,
  }));
}

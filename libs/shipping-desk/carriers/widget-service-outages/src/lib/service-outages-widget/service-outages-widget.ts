import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CarrierRow } from '@marketplace/entities/carrier/ui';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import {
  ServiceOutagesOptions,
  readServiceOutagesOptions,
} from '../service-outages-options';

/** Carriers that are not taking parcels. */
@Component({
  selector: 'shipping-desk-service-outages-widget',
  imports: [CarrierRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './service-outages-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((carriers.hasValue() && !carriers.value().items.length))`,
  },
})
export class ServiceOutagesWidget {
  private readonly widget = injectWidget<ServiceOutagesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CarriersStore);
  protected readonly options = readServiceOutagesOptions(this.widget.options);
  protected readonly carriers = this.store.list(() => ({
    sort: 'maxWeight',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanCard } from '@marketplace/entities/plan/ui';
import { ServiceCatalogStore } from '@marketplace/field-service/service-catalog/data-access';
import { AddOnsOptions, readAddOnsOptions } from '../add-ons-options';

/** What can be booked on top. */
@Component({
  selector: 'field-service-add-ons-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PlanCard,
    TextPipe,
  ],
  templateUrl: './add-ons-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class AddOnsWidget {
  private readonly widget = injectWidget<AddOnsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ServiceCatalogStore);
  protected readonly options = readAddOnsOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}

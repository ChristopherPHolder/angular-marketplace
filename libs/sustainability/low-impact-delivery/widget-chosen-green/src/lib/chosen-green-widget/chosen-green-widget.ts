import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CarrierCard } from '@marketplace/entities/carrier/ui';
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import {
  ChosenGreenOptions,
  readChosenGreenOptions,
} from '../chosen-green-options';

/** Carriers that can be chosen. */
@Component({
  selector: 'sustainability-chosen-green-widget',
  imports: [
    Arrangement,
    CarrierCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './chosen-green-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((carriers.hasValue() && !carriers.value().items.length))`,
  },
})
export class ChosenGreenWidget {
  private readonly widget = injectWidget<ChosenGreenOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LowImpactDeliveryStore);
  protected readonly options = readChosenGreenOptions(this.widget.options);
  protected readonly carriers = this.store.carriers(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}

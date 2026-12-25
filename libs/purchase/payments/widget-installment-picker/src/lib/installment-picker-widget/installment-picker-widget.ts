import { Component, computed, inject } from '@angular/core';
import {
  OfferedPlan,
  PlanColumns,
  PlanTable,
} from '@marketplace/core/catalog/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import {
  InstallmentPickerOptions,
  readInstallmentPickerOptions,
} from '../installment-picker-options';

/** What it costs a month, for who would rather pay in parts. */
@Component({
  selector: 'purchase-installment-picker-widget',
  imports: [PlanColumns, PlanTable, WidgetFrame],
  templateUrl: './installment-picker-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class InstallmentPickerWidget {
  private readonly widget = injectWidget<InstallmentPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PaymentsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'columns';
  protected readonly options = readInstallmentPickerOptions(
    this.widget.options,
  );
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly plans = computed((): readonly OfferedPlan[] => {
    const amount = this.listing.hasValue()
      ? (this.listing.value()?.price.amount ?? 0)
      : 0;
    return [
      {
        name: '3 months',
        price: Math.round(amount / 3),
        text: 'Costs nothing extra',
        includes: 'The first part today; Pay the rest any time',
      },
      {
        name: '6 months',
        price: Math.round((amount * 1.02) / 6),
        text: 'Two percent on top',
        includes: 'The first part in 30 days; Pay the rest any time',
      },
      {
        name: '12 months',
        price: Math.round((amount * 1.06) / 12),
        text: 'Six percent on top',
        includes:
          'The first part in 30 days; Pay the rest any time; Skip one month',
      },
    ];
  });
}

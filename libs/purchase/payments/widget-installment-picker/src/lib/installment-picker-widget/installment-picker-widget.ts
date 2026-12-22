import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { InstallmentPickerColumns } from '../installment-picker-columns/installment-picker-columns';
import {
  InstallmentPickerOptions,
  readInstallmentPickerOptions,
} from '../installment-picker-options';
import { InstallmentPickerPlan } from '../installment-picker-plan';
import { InstallmentPickerSkeleton } from '../installment-picker-skeleton/installment-picker-skeleton';
import { InstallmentPickerTable } from '../installment-picker-table/installment-picker-table';

/** What it costs a month, for who would rather pay in parts. */
@Component({
  selector: 'purchase-installment-picker-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    InstallmentPickerColumns,
    InstallmentPickerSkeleton,
    InstallmentPickerTable,
    TextPipe,
  ],
  templateUrl: './installment-picker-widget.html',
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
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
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
  protected readonly plans = computed((): readonly InstallmentPickerPlan[] => {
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

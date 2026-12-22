import { Component, computed, inject, input, signal } from '@angular/core';
import { AreaChart, StackedBarChart } from '@marketplace/core/charts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Payment, byYear } from '@marketplace/services/finance/util';

/** Up to here every month has a bar of its own. */
const FEW_MONTHS = 24;

/** Where the money goes: how much is interest, and how fast the loan gets smaller. */
@Component({
  selector: 'services-repayment-chart',
  imports: [
    AreaChart,
    SegmentedControl,
    SegmentedOption,
    StackedBarChart,
    TextPipe,
  ],
  template: `
    <ds-segmented-control
      size="small"
      [label]="'What the chart shows' | text"
      [(value)]="view"
    >
      <ds-segmented-option value="paid">{{
        'What you pay' | text
      }}</ds-segmented-option>
      <ds-segmented-option value="left">{{
        'What is left' | text
      }}</ds-segmented-option>
    </ds-segmented-control>
    @if (view() === 'paid') {
      <core-stacked-bar-chart
        [label]="'What you pay' | text"
        [categories]="categories()"
        [series]="paid()"
        [format]="format()"
      />
    } @else {
      <core-area-chart
        [label]="'What is left' | text"
        [categories]="categories()"
        [series]="left()"
        [format]="format()"
      />
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }

    ds-segmented-control {
      justify-self: start;
    }
  `,
})
export class RepaymentChart {
  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);

  readonly payments = input.required<readonly Payment[]>();

  protected readonly view = signal('paid');
  protected readonly format = computed(
    (): Intl.NumberFormatOptions => ({
      style: 'currency',
      currency: this.market.configuration().currency,
      maximumFractionDigits: 0,
    }),
  );
  private readonly parts = computed(() => {
    const payments = this.payments();
    return payments.length > FEW_MONTHS
      ? byYear(payments).map((year) => ({
          ...year,
          name: this.texts.text('Year {number}', { number: year.year }),
        }))
      : payments.map((payment) => ({ ...payment, name: `${payment.month}` }));
  });
  protected readonly categories = computed(() =>
    this.parts().map(({ name }) => name),
  );
  protected readonly paid = computed(() => [
    {
      name: this.texts.text('Paid back'),
      values: this.parts().map(({ repaid }) => repaid),
    },
    {
      name: this.texts.text('Interest'),
      values: this.parts().map(({ interest }) => interest),
    },
  ]);
  protected readonly left = computed(() => [
    {
      name: this.texts.text('What is left'),
      values: this.parts().map(({ left }) => left),
    },
  ]);
}

import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';
import {
  DeclineRateOptions,
  readDeclineRateOptions,
} from '../decline-rate-options';

/** What the groups are called. */
const DECLINE_RATE_GROUPS: Readonly<Record<string, string>> = {
  applied: 'Wants to join',
  active: 'Active',
  paused: 'Paused',
  declined: 'Declined',
  ended: 'Ended',
};

/** Providers counted by state. */
@Component({
  selector: 'treasury-decline-rate-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (partners.hasValue()) {
      @if (!partners.value().items.length) {
        <ds-empty-state
          [heading]="'There are no providers' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="State"
          valueLabel="Providers"
          [parts]="entries()"
          [format]="format()"
        />
      }
    } @else if (partners.error()) {
      <core-error-message
        message="We couldn’t load the partners"
        (retry)="partners.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
export class DeclineRateWidget {
  private readonly widget = injectWidget<DeclineRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PaymentProvidersStore);
  private readonly texts = inject(Texts);
  protected readonly options = readDeclineRateOptions(this.widget.options);
  protected readonly partners = this.store.list(() => ({ pageSize: 100 }));
  protected readonly format = computed(() => ({ maximumFractionDigits: 1 }));
  protected readonly entries = computed((): readonly ChartSlice[] => {
    const totals = new Map<string, number>();
    for (const one of this.partners.hasValue()
      ? (this.partners.value()?.items ?? [])
      : []) {
      const key = String(one.status ?? '');
      totals.set(key, (totals.get(key) ?? 0) + 1);
    }
    return [...totals]
      .map(([key, value]) => ({
        label: this.texts.text(DECLINE_RATE_GROUPS[key] ?? key),
        value,
      }))
      .toSorted((one, other) => other.value - one.value)
      .slice(0, this.options.count);
  });
}

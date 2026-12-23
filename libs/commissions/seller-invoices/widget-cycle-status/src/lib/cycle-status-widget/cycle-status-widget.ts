import { Component, computed, inject } from '@angular/core';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CycleStatusOptions,
  readCycleStatusOptions,
} from '../cycle-status-options';

/** How much of this round of invoices is settled. */
@Component({
  selector: 'commissions-cycle-status-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (invoices.hasValue()) {
      @if (!invoices.value().items.length) {
        <ds-empty-state
          [heading]="'No invoices this cycle' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="paid"
          open="outstanding"
        />
      }
    } @else if (invoices.error()) {
      <core-error-message
        message="We couldn’t load the invoices"
        (retry)="invoices.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class CycleStatusWidget {
  private readonly widget = injectWidget<CycleStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellerInvoicesStore);
  protected readonly options = readCycleStatusOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.invoices.hasValue() ? (this.invoices.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'paid')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

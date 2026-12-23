import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import {
  RecognisedThisMonthOptions,
  readRecognisedThisMonthOptions,
} from '../recognised-this-month-options';

/** What of the month is already booked. */
@Component({
  selector: 'recurring-recognised-this-month-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (ledgerEntries.hasValue()) {
      @if (!ledgerEntries.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is booked yet' | text"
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
          unit="money"
          reached="posted"
          open="to post"
        />
      }
    } @else if (ledgerEntries.error()) {
      <core-error-message
        message="We couldn’t load the entries"
        (retry)="ledgerEntries.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerEntries.hasValue() && !ledgerEntries.value().items.length))`,
  },
})
export class RecognisedThisMonthWidget {
  private readonly widget = injectWidget<RecognisedThisMonthOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RevenueSchedulesStore);
  protected readonly options = readRecognisedThisMonthOptions(
    this.widget.options,
  );
  protected readonly ledgerEntries = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.ledgerEntries.hasValue()
      ? (this.ledgerEntries.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'posted')
      .reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
  protected readonly target = computed(() =>
    this.all().reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
  );
}

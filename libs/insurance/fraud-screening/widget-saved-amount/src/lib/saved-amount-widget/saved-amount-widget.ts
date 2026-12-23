import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import {
  SavedAmountOptions,
  readSavedAmountOptions,
} from '../saved-amount-options';

/** How many alerts led to action. */
@Component({
  selector: 'insurance-saved-amount-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (abuseReports.hasValue()) {
      @if (!abuseReports.value().items.length) {
        <ds-empty-state [heading]="'No alerts yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="acted on"
          open="not acted on"
        />
      }
    } @else if (abuseReports.error()) {
      <core-error-message
        message="We couldn’t load the reports"
        (retry)="abuseReports.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((abuseReports.hasValue() && !abuseReports.value().items.length))`,
  },
})
export class SavedAmountWidget {
  private readonly widget = injectWidget<SavedAmountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FraudScreeningStore);
  protected readonly options = readSavedAmountOptions(this.widget.options);
  protected readonly abuseReports = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.abuseReports.hasValue()
      ? (this.abuseReports.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'action-taken')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

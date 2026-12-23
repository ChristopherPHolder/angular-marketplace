import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import { LossRateOptions, readLossRateOptions } from '../loss-rate-options';

/** How many fraud reports led to action. */
@Component({
  selector: 'treasury-loss-rate-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (abuseReports.hasValue()) {
      @if (!abuseReports.value().items.length) {
        <ds-empty-state [heading]="'There are no reports' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="acted on"
          open="open"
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
export class LossRateWidget {
  private readonly widget = injectWidget<LossRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FraudPaymentsStore);
  protected readonly options = readLossRateOptions(this.widget.options);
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

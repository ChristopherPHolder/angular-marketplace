import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import { RetentionOptions, readRetentionOptions } from '../retention-options';

/** How many stayed after their year. */
@Component({
  selector: 'insurance-retention-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (covers.hasValue()) {
      @if (!covers.value().items.length) {
        <ds-empty-state [heading]="'No renewals yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="kept"
          open="lost"
        />
      }
    } @else if (covers.error()) {
      <core-error-message
        message="We couldn’t load the covers"
        (retry)="covers.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((covers.hasValue() && !covers.value().items.length))`,
  },
})
export class RetentionWidget {
  private readonly widget = injectWidget<RetentionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RenewalsDeskStore);
  protected readonly options = readRetentionOptions(this.widget.options);
  protected readonly covers = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.covers.hasValue() ? (this.covers.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'active')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

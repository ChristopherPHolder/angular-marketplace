import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import { SaveRateOptions, readSaveRateOptions } from '../save-rate-options';

/** How many who could leave are still here. */
@Component({
  selector: 'recurring-save-rate-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (subscriptions.hasValue()) {
      @if (!subscriptions.value().items.length) {
        <ds-empty-state
          [heading]="'Nobody has subscribed' | text"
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
          reached="staying"
          open="gone"
        />
      }
    } @else if (subscriptions.error()) {
      <core-error-message
        message="We couldn’t load the subscriptions"
        (retry)="subscriptions.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class SaveRateWidget {
  private readonly widget = injectWidget<SaveRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RetentionStore);
  protected readonly options = readSaveRateOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.subscriptions.hasValue()
      ? (this.subscriptions.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'active')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

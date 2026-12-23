import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import {
  RecoveryRateOptions,
  readRecoveryRateOptions,
} from '../recovery-rate-options';

/** How much of the returned stock can be sold. */
@Component({
  selector: 'returns-center-recovery-rate-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (stockItems.hasValue()) {
      @if (!stockItems.value().items.length) {
        <ds-empty-state [heading]="'Nothing came back' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="sellable"
          open="not sellable"
        />
      }
    } @else if (stockItems.error()) {
      <core-error-message
        message="We couldn’t load the stock"
        (retry)="stockItems.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class RecoveryRateWidget {
  private readonly widget = injectWidget<RecoveryRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispositionStore);
  protected readonly options = readRecoveryRateOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.stockItems.hasValue() ? (this.stockItems.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'available')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { BreakageOptions, readBreakageOptions } from '../breakage-options';

/** How much of the credit is final. */
@Component({
  selector: 'rewards-breakage-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (ledgerEntries.hasValue()) {
      @if (!ledgerEntries.value().items.length) {
        <ds-empty-state [heading]="'No entries yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="booked"
          open="open"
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
export class BreakageWidget {
  private readonly widget = injectWidget<BreakageOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoreCreditStore);
  protected readonly options = readBreakageOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.ledgerEntries.hasValue()
      ? (this.ledgerEntries.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'posted')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

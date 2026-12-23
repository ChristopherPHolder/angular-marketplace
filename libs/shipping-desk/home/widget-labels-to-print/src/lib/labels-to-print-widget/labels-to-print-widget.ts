import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/shipping-desk/home/data-access';
import {
  LabelsToPrintOptions,
  readLabelsToPrintOptions,
} from '../labels-to-print-options';

/** How many parcels have left the desk. */
@Component({
  selector: 'shipping-desk-labels-to-print-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (shipments.hasValue()) {
      @if (!shipments.value().items.length) {
        <ds-empty-state [heading]="'No parcels yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="sent"
          open="to print"
        />
      }
    } @else if (shipments.error()) {
      <core-error-message
        message="We couldn’t load the deliveries"
        (retry)="shipments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class LabelsToPrintWidget {
  private readonly widget = injectWidget<LabelsToPrintOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readLabelsToPrintOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.shipments.hasValue() ? (this.shipments.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'sent')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}

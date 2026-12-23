import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShippingStore } from '@marketplace/selling/shipping/data-access';
import {
  LabelsToPrintOptions,
  readLabelsToPrintOptions,
} from '../labels-to-print-options';

/** How many parcels wait for a label, for whom, and the way to the printer. */
@Component({
  selector: 'selling-labels-to-print-widget',
  imports: [Button, ErrorMessage, LoadingState, MarketLink, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (parcels.hasValue()) {
      @let count = parcels.value().total;
      @if (count) {
        <p class="count">
          {{
            (count === 1 ? '1 parcel' : '{count} parcels')
              | text: { count: count }
          }}
        </p>
        <ul>
          @for (parcel of parcels.value().items; track parcel.id) {
            <li>
              <span>{{ parcel.orderName }}</span>
              <span>{{ parcel.carrier }}</span>
            </li>
          }
        </ul>
        <a dsButton coreMarketLink="selling/shipping/shipping-labels">{{
          'Print the labels' | text
        }}</a>
      } @else {
        <p>{{ 'Everything is packed. Good work.' | text }}</p>
      }
    } @else if (parcels.error()) {
      <core-error-message
        message="We couldn’t load your parcels"
        (retry)="parcels.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    .count {
      color: var(--color-text);
      font: 700 1.75rem / 1.2 var(--font-heading);
    }
    ul {
      margin: calc(var(--space) * 3) 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    li span:last-child {
      color: var(--color-text-muted);
    }
  `,
  host: { '[hidden]': 'isHidden()' },
})
export class LabelsToPrintWidget {
  private readonly widget = injectWidget<LabelsToPrintOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readLabelsToPrintOptions(this.widget.options);
  protected readonly parcels = inject(ShippingStore).waiting(() => ({
    pageSize: this.options.most,
  }));
  protected readonly isHidden = computed(
    () =>
      this.options.whenEmpty === 'hide' &&
      this.parcels.hasValue() &&
      !this.parcels.value()?.total,
  );
}

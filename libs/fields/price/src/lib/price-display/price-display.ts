import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Money } from '@marketplace/toolkit/money';
import { Price, discountOf, readPrice } from '../price';
import { PricePipe } from '../price-pipe';

/** Price on the page of a listing. */
@Component({
  selector: 'field-price-display',
  imports: [Badge, MoneyPipe, PricePipe, TextPipe],
  template: `
    @if (value(); as price) {
      <strong>{{ price | price }}</strong>
      @if (before(); as before) {
        <s
          ><span class="visually-hidden">{{ 'Before' | text }} </span
          >{{ before | money }}</s
        >
        <ds-badge tone="danger">−{{ discount() }}%</ds-badge>
      }
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: calc(var(--space) * 2);
    }
    strong {
      font-size: 1.25em;
    }
    s {
      color: var(--color-text-muted);
    }
    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
})
export class PriceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });

  protected readonly before = computed<Money | undefined>(() => {
    const price = this.value();
    return price?.was
      ? { amount: price.was, currency: price.currency }
      : undefined;
  });
  protected readonly discount = computed(() => {
    const price = this.value();
    return price && discountOf(price);
  });
}

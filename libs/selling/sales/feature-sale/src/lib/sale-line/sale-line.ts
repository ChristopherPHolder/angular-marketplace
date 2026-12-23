import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
} from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { OrderLine, orderSubtotal } from '@marketplace/entities/order/model';

/** One thing somebody bought. While it is packed, it can be ticked off. */
@Component({
  selector: 'selling-sale-line',
  imports: [Checkbox, Image, Link, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  template: `@if (packing()) {
      <ds-checkbox
        [checked]="isPacked()"
        [label]="'{item} is in the box' | text: { item: line().listingName }"
        (checkedChange)="isPacked.set($event)"
      />
    }
    <ds-image ratio="1" alt="" [src]="line().picture?.src" />
    <div>
      <a dsLink [coreMarketLink]="'listing/details/' + line().listingId">{{
        line().listingName
      }}</a>
      <small>{{ line().quantity | number }} × {{ line().price | money }}</small>
    </div>
    <strong>{{ sum() | money }}</strong>`,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 4);
    }
    ds-image {
      flex: none;
      inline-size: 4.5rem;
    }
    div {
      flex: 1;
      min-inline-size: 0;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
    strong {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class SaleLine {
  readonly line = input.required<OrderLine>();
  readonly packing = input(false, { transform: booleanAttribute });
  readonly isPacked = model(false);

  protected readonly sum = computed(() =>
    orderSubtotal([this.line()], this.line().price.currency),
  );
}

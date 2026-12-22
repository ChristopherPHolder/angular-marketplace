import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Price, discountOf, taxIn } from '@marketplace/entities/price/model';

/** What people look for in a price. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-price-highlight',
  imports: [Badge, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './price-highlight.html',
  styleUrl: './price-highlight.scss',
})
export class PriceHighlight {
  readonly price = input.required<Price>();

  protected readonly discount = computed(() => discountOf(this.price()));
  protected readonly tax = computed(() => taxIn(this.price()));
}

import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PRICE_LIST_STATUSES,
  PriceList,
  priceListOption,
} from '@marketplace/entities/price-list/model';

/** Where it stands, in a word and a color: draft, in use, expired. */
@Component({
  selector: 'entity-price-list-label',
  imports: [Badge, TextPipe],
  templateUrl: './price-list-label.html',
  styleUrl: './price-list-label.scss',
})
export class PriceListLabel {
  readonly priceList = input.required<PriceList>();

  protected readonly status = computed(() =>
    priceListOption(PRICE_LIST_STATUSES, this.priceList().status),
  );
}

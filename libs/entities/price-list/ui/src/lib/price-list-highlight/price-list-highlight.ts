import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

/** What people look for in a price list. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-price-list-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './price-list-highlight.html',
})
export class PriceListHighlight {
  readonly priceList = input.required<PriceList>();
}

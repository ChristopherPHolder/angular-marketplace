import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

/** What people look for in a market. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-market-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './market-highlight.html',
})
export class MarketHighlight {
  readonly market = input.required<Market>();
}

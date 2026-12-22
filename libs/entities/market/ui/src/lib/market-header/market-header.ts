import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Market } from '@marketplace/entities/market/model';

import { MarketHighlight } from '../market-highlight/market-highlight';
import { MarketLabel } from '../market-label/market-label';
import { MarketTitlePipe } from '../market-title-pipe';

/** The top of a page about one market. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-market-header',
  imports: [
    Avatar,
    MarketHighlight,
    MarketLabel,
    MarketTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './market-header.html',
  styleUrl: './market-header.scss',
})
export class MarketHeader {
  readonly market = input.required<Market>();
}

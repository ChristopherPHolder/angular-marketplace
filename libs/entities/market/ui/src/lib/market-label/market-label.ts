import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MARKET_STATUSES,
  Market,
  marketOption,
} from '@marketplace/entities/market/model';

/** Where it stands, in a word and a color: not open yet, open, maintenance, closed. */
@Component({
  selector: 'entity-market-label',
  imports: [Badge, TextPipe],
  templateUrl: './market-label.html',
  styleUrl: './market-label.scss',
})
export class MarketLabel {
  readonly market = input.required<Market>();

  protected readonly status = computed(() =>
    marketOption(MARKET_STATUSES, this.market().status),
  );
}

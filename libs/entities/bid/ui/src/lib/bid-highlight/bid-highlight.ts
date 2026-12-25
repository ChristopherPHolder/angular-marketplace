import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Countdown } from '@marketplace/design-system/countdown';
import { Bid } from '@marketplace/entities/bid/model';

/** What people look for in a bid. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-bid-highlight',
  imports: [Countdown, MoneyPipe, TextPipe],
  templateUrl: './bid-highlight.html',
})
export class BidHighlight {
  readonly bid = input.required<Bid>();
}

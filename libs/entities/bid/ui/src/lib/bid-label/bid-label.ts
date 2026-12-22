import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { BID_STATUSES, Bid, bidOption } from '@marketplace/entities/bid/model';

/** Where it stands, in a word and a color: highest bid, outbid, won, lost, withdrawn. */
@Component({
  selector: 'entity-bid-label',
  imports: [Badge, TextPipe],
  templateUrl: './bid-label.html',
  styleUrl: './bid-label.scss',
})
export class BidLabel {
  readonly bid = input.required<Bid>();

  protected readonly status = computed(() =>
    bidOption(BID_STATUSES, this.bid().status),
  );
}

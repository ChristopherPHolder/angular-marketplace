import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BIDDER_STATUSES,
  Bidder,
  bidderOption,
} from '@marketplace/entities/bidder/model';

/** Where it stands, in a word and a color: to check, may bid, refused, blocked. */
@Component({
  selector: 'entity-bidder-label',
  imports: [Badge, TextPipe],
  templateUrl: './bidder-label.html',
  styleUrl: './bidder-label.scss',
})
export class BidderLabel {
  readonly bidder = input.required<Bidder>();

  protected readonly status = computed(() =>
    bidderOption(BIDDER_STATUSES, this.bidder().status),
  );
}

import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidTitlePipe } from '../bid-title-pipe';

/** Everything about one bid beside a list, in groups that fold. */
@Component({
  selector: 'entity-bid-detail-panel',
  imports: [BidTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-detail-panel.html',
  styleUrl: './bid-detail-panel.scss',
})
export class BidDetailPanel {
  readonly bid = input.required<Bid>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.bid().id);
    this.copied.set(true);
  }
}

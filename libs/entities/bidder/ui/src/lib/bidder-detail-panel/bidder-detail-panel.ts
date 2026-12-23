import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BIDDER_WAY_OPTIONS, Bidder } from '@marketplace/entities/bidder/model';

import { BidderTitlePipe } from '../bidder-title-pipe';

/** Everything about one bidder beside a list, in groups that fold. */
@Component({
  selector: 'entity-bidder-detail-panel',
  imports: [BidderTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bidder-detail-panel.html',
  styleUrl: './bidder-detail-panel.scss',
})
export class BidderDetailPanel {
  readonly bidder = input.required<Bidder>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.bidder().id);
    this.copied.set(true);
  }
}

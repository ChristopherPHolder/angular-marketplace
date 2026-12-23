import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketTitlePipe } from '../market-title-pipe';

/** Everything about one market beside a list, in groups that fold. */
@Component({
  selector: 'entity-market-detail-panel',
  imports: [DatePipe, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-detail-panel.html',
  styleUrl: './market-detail-panel.scss',
})
export class MarketDetailPanel {
  readonly market = input.required<Market>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.market().id);
    this.copied.set(true);
  }
}

import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** The markets by their logo, large enough to recognise. */
@Component({
  selector: 'entity-market-wall',
  imports: [MarketLink, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-wall.html',
  styleUrl: './market-wall.scss',
})
export class MarketWall {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.markets().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.markets().length - this.pictured().length,
  );
}

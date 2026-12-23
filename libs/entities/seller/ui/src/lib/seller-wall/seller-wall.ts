import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** The sellers by their logo, large enough to recognise. */
@Component({
  selector: 'entity-seller-wall',
  imports: [MarketLink, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-wall.html',
  styleUrl: './seller-wall.scss',
})
export class SellerWall {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.sellers().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.sellers().length - this.pictured().length,
  );
}

import { Component, input } from '@angular/core';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { SharedPicture } from '@marketplace/interactions/changing-page';

/**
 * One thing somebody bid on or made an offer for: its picture and its name, what
 * there is to say about it, and at the end what they can do now.
 *
 * ```html
 * <purchase-thing-row [listingId]="…" [name]="…" [link]="…" look="good">
 *   <p>You offered €40</p>
 *   <button slot="end" dsButton>…</button>
 * </purchase-thing-row>
 * ```
 */
@Component({
  selector: 'purchase-thing-row',
  imports: [CardLink, Image, MarketLink, SharedPicture],
  template: `<ds-image
      ratio="1"
      alt=""
      [src]="picture()?.src"
      [fit]="picture()?.isCutOut ? 'contain' : 'cover'"
      [interactionSharedPicture]="'listing/' + listingId()"
    />
    <div class="words">
      <a dsCardLink [coreMarketLink]="link()">{{ name() }}</a>
      <ng-content />
    </div>
    <div class="end"><ng-content select="[slot=end]" /></div>`,
  styleUrl: './thing-row.scss',
  host: { '[attr.data-look]': 'look()' },
})
export class ThingRow {
  readonly listingId = input.required<string>();
  readonly name = input.required<string>();
  /** Within the market: `listing/details/demo:4`. */
  readonly link = input.required<string>();
  readonly picture = input<Picture>();
  /** `good` and `urgent` stand out, because waiting costs something. */
  readonly look = input<'plain' | 'good' | 'urgent' | 'over'>('plain');
}

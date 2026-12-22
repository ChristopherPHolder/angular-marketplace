import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';

interface Picture {
  readonly src: string;
  readonly alt?: string;
}

/**
 * On the page of one thing: which one it is and what can be done with it.
 *
 * ```html
 * <core-record-heading [heading]="offer | offerTitle" back="purchase/offers" backLabel="My offers">
 *   <entity-offer-label state [offer]="offer" />
 *   <p summary>…</p>
 *   <button dsButton>Accept</button>
 * </core-record-heading>
 * ```
 */
@Component({
  selector: 'core-record-heading',
  imports: [Icon, Image, MarketLink, TextPipe],
  templateUrl: './record-heading.html',
  styleUrl: './record-heading.scss',
})
export class RecordHeading {
  /** Its name, as people gave it. It is shown as it is. */
  readonly heading = input.required<string>();
  /** The page with all of them, such as `purchase/offers`. */
  readonly back = input<string>();
  /** What that page is called, in English. */
  readonly backLabel = input('');
  /** Large, above everything. */
  readonly cover = input<Picture>();
  /** Small, next to the name: a face or a logo. */
  readonly mark = input<Picture>();
}

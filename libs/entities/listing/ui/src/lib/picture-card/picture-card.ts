import { Component, computed, input } from '@angular/core';
import type { Params } from '@angular/router';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { SharedPicture } from '@marketplace/interactions/changing-page';
import { CardPicture } from './card-picture';

/** Two rows of two. More would make the pictures too small. */
const MOST = 4;

/**
 * A few pictures under one heading, and a link to more of them. Many of these
 * beside each other make a front page: each one is about something else. It is
 * not there while it has nothing to show.
 *
 * ```html
 * <entity-picture-card heading="Buy again" [pictures]="pictures()" link="orders/history/buy-again" />
 * ```
 */
@Component({
  selector: 'entity-picture-card',
  imports: [
    Icon,
    Link,
    MarketLink,
    MediaImage,
    SharedPicture,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './picture-card.html',
  styleUrl: './picture-card.scss',
  host: { '[hidden]': '!shown().length' },
})
export class PictureCard {
  readonly heading = input.required<string>();
  /** In small letters above the heading, such as why it is there. */
  readonly lead = input('');
  readonly pictures = input.required<readonly CardPicture[]>();
  /** What the pictures have in common, such as `listing`: they grow into its page. */
  readonly of = input('listing');
  /** Where there is more. */
  readonly link = input('');
  readonly linkLabel = input('See more');
  readonly linkParams = input<Params>({});

  protected readonly shown = computed(() => this.pictures().slice(0, MOST));
}

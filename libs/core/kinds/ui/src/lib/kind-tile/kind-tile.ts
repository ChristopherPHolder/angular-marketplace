import { Component, computed, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import {
  Kind,
  KindField,
  Thing,
  factsOf,
  fieldNamed,
  firstPicture,
  isNumeric,
} from '@marketplace/core/kinds/util';
import { MediaImage } from '@marketplace/core/media/ui';
import { backdropOf } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  SharedPicture,
  SharedTitle,
} from '@marketplace/interactions/changing-page';
import { KindMark } from '../kind-mark/kind-mark';
import { KindValue } from '../kind-value/kind-value';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'core-kind-tile',
  imports: [
    CardLink,
    Image,
    KindMark,
    KindValue,
    MarketLink,
    MediaImage,
    SharedPicture,
    SharedTitle,
    SpeculativeLink,
  ],
  templateUrl: './kind-tile.html',
  styleUrl: './kind-tile.scss',
  host: {
    '[class.pictured]': 'kind().look.image',
    '[class.cut-out]': 'picture()?.isCutOut',
    '[style.background]': 'backdrop()',
  },
})
export class KindTile<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  /** Its picture and name grow into the page about it, where the market wants that. */
  protected readonly shared = computed(
    () => this.link() && `${this.kind().name}/${this.one().id}`,
  );

  protected readonly picture = computed(() =>
    firstPicture(this.one(), fieldNamed(this.kind(), this.kind().look.image)),
  );
  /** Behind the whole tile, so only what is cut out moves to another page. */
  protected readonly backdrop = computed(() => {
    const picture = this.picture();
    return picture && backdropOf(picture);
  });
  /**
   * A number or a date rather than what sort it is. Without a unit nobody knows
   * what a number counts, so then it is who or where.
   */
  protected readonly main = computed(() => {
    const kind = this.kind();
    const facts = factsOf(kind, this.one());
    return (
      fieldNamed(kind, kind.look.amount) ??
      facts.find((field) => isNumeric(field) && saysWhatItCounts(field)) ??
      fieldNamed(kind, kind.look.subtitle) ??
      facts.find((field) => field.kind !== 'choice') ??
      facts[0]
    );
  });
}

const saysWhatItCounts = ({ kind, unit }: KindField): boolean =>
  kind !== 'number' || unit !== undefined;

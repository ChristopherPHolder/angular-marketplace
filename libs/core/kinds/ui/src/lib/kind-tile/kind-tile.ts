import { Component, computed, input } from '@angular/core';
import {
  Kind,
  Thing,
  factsOf,
  fieldNamed,
  firstPicture,
  isNumeric,
} from '@marketplace/core/kinds/util';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { KindMark } from '../kind-mark/kind-mark';
import { KindValue } from '../kind-value/kind-value';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'core-kind-tile',
  imports: [CardLink, Image, KindMark, KindValue, MarketLink, MediaImage],
  templateUrl: './kind-tile.html',
  styleUrl: './kind-tile.scss',
  host: {
    '[class.pictured]': 'kind().look.image',
    '[class.cut-out]': 'picture()?.isCutOut',
  },
})
export class KindTile<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly picture = computed(() =>
    firstPicture(this.one(), fieldNamed(this.kind(), this.kind().look.image)),
  );
  /** A number or a date rather than what sort it is. */
  protected readonly main = computed(() => {
    const kind = this.kind();
    const facts = factsOf(kind, this.one());
    return (
      fieldNamed(kind, kind.look.amount) ??
      facts.find((field) => isNumeric(field)) ??
      facts.find((field) => field.kind !== 'choice') ??
      facts[0]
    );
  });
}

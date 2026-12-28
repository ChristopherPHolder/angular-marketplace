import { Component, computed, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import {
  KindViews,
  Thing,
  fieldNamed,
  firstPicture,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  SharedPicture,
  SharedTitle,
} from '@marketplace/interactions/changing-page';
import { KindHighlight } from '../kind-highlight/kind-highlight';
import { KindLabel } from '../kind-label/kind-label';
import { KindMark } from '../kind-mark/kind-mark';
import { KindValuePipe } from '../kind-value-pipe';

/** One of them for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'core-kind-card',
  imports: [
    Card,
    CardLink,
    Image,
    KindHighlight,
    KindLabel,
    KindMark,
    KindValuePipe,
    MarketLink,
    SharedPicture,
    SharedTitle,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './kind-card.html',
  styleUrl: './kind-card.scss',
})
export class KindCard<T extends Thing> {
  readonly views = input.required<KindViews<T>>();
  readonly one = input.required<T>();

  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kind = computed(() => this.views().kind);
  /** Its picture and name grow into the page about it, where the market wants that. */
  protected readonly shared = computed(
    () => this.link() && `${this.kind().name}/${this.one().id}`,
  );
  protected readonly picture = computed(() =>
    firstPicture(this.one(), fieldNamed(this.kind(), this.kind().look.image)),
  );
  protected readonly subtitle = this.fieldFor('subtitle');
  protected readonly text = this.fieldFor('text');
  protected readonly moment = this.fieldFor('moment');

  private fieldFor(part: 'subtitle' | 'text' | 'moment') {
    return computed(() => fieldNamed(this.kind(), this.kind().look[part]));
  }
}

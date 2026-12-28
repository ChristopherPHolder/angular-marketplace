import { Component, booleanAttribute, computed, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { Kind, Thing, factsOf, fieldNamed } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import {
  SharedPicture,
  SharedTitle,
} from '@marketplace/interactions/changing-page';
import { KindLabel } from '../kind-label/kind-label';
import { KindMark } from '../kind-mark/kind-mark';
import { KindValuePipe } from '../kind-value-pipe';
import { KindValue } from '../kind-value/kind-value';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'core-kind-row',
  imports: [
    CardLink,
    KindLabel,
    KindMark,
    KindValue,
    KindValuePipe,
    MarketLink,
    SharedPicture,
    SharedTitle,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './kind-row.html',
  styleUrl: './kind-row.scss',
})
export class KindRow<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
  /** Only what it is and how much. */
  readonly brief = input(false, { transform: booleanAttribute });

  /** Its picture and name grow into the page about it, where the market wants that. */
  protected readonly shared = computed(
    () => this.link() && `${this.kind().name}/${this.one().id}`,
  );
  protected readonly subtitle = computed(() => {
    const field = fieldNamed(this.kind(), this.kind().look.subtitle);
    return field?.kind === 'choice' ? undefined : field;
  });
  protected readonly amount = computed(() =>
    fieldNamed(this.kind(), this.kind().look.amount),
  );
  protected readonly facts = computed(() =>
    factsOf(this.kind(), this.one())
      .filter((field) => field.name !== this.kind().look.amount)
      .slice(0, 3),
  );
}

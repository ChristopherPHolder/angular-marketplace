import { Component, computed, inject, input, output } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { hasValue, wordsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import {
  MyThings,
  Thing,
} from '@marketplace/product/compatibility/data-access';

/** One thing somebody owns: what we know about it, and what to do with it. */
@Component({
  selector: 'product-thing-card',
  imports: [Badge, Button, Field, MarketLink, TextPipe],
  templateUrl: './thing-card.html',
  styleUrl: './thing-card.scss',
})
export class ThingCard {
  private readonly things = inject(MyThings);

  /** With the name people see. */
  readonly thing = input.required<Thing>();
  readonly isUsual = input(false);
  /** Whether there are others of its kind to prefer it to. */
  readonly hasOthers = input(false);
  readonly preferred = output<void>();
  readonly dropped = output<void>();

  protected readonly kind = computed(
    () => this.things.kinds()[this.thing().kind],
  );
  protected readonly facts = computed(() =>
    this.kind()
      .attributes.map((attribute) => ({
        attribute,
        value: this.thing().says[attribute.name],
      }))
      .filter(({ value }) => hasValue(value)),
  );
  protected readonly missing = computed(
    () => this.kind().attributes.length - this.facts().length,
  );
  /** Enough words to find something for it, not so many that nothing is left. */
  protected readonly search = computed(() =>
    this.facts()
      .flatMap(({ value }) => wordsIn(value).slice(0, 1))
      .slice(0, 2)
      .join(' '),
  );
}

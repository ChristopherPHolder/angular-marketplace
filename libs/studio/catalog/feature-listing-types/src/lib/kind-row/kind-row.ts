import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Kind } from '@marketplace/studio/catalog/data-access';

/** One kind of listing: how much it asks, and how many there are. */
@Component({
  selector: 'studio-kind-row',
  imports: [Button, MarketLink, Skeleton, TextPipe],
  templateUrl: './kind-row.html',
  styleUrl: './kind-row.scss',
})
export class KindRow {
  readonly kind = input.required<Kind>();
  /** How many there are. Missing while nobody has counted. */
  readonly listings = input<number>();
  readonly locked = input(false);
  readonly copied = output<void>();
  readonly removed = output<void>();

  private readonly texts = inject(Texts);
  protected readonly filters = computed(() => {
    const count = this.kind().attributes.filter(({ filter }) => filter).length;
    return this.texts.text(count === 1 ? 'one filter' : '{count} filters', {
      count,
    });
  });
}

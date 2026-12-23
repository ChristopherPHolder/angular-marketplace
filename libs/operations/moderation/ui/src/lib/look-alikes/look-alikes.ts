import { Component, computed, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { LookAlike } from '@marketplace/operations/moderation/util';
import { PictureComparison } from '../picture-comparison/picture-comparison';

/** Other listings with the same pictures or words, and a closer look at them. */
@Component({
  selector: 'operations-look-alikes',
  imports: [
    Badge,
    Button,
    Link,
    ListingTitlePipe,
    MarketLink,
    PictureComparison,
    TextPipe,
  ],
  templateUrl: './look-alikes.html',
  styleUrl: './look-alikes.scss',
})
export class LookAlikes {
  private readonly texts = inject(Texts);

  readonly listing = input.required<Listing>();
  readonly found = input.required<readonly LookAlike[]>();

  /** The id of the one whose pictures are being compared. */
  protected readonly compared = signal<string | undefined>(undefined);
  protected readonly entries = computed(() =>
    this.found().map((one) => {
      const [pair] = one.pictures.toSorted((a, b) => b.likeness - a.likeness);
      return {
        ...one,
        id: one.listing.id,
        share: this.texts.number(Math.max(one.words, pair?.likeness ?? 0), {
          style: 'percent',
          maximumFractionDigits: 0,
        }),
        hasSamePicture: (pair?.likeness ?? 0) >= one.words,
        mine: pair && this.listing().pictures[pair.mine],
        theirs: pair && one.listing.pictures[pair.theirs],
      };
    }),
  );

  protected compare(id: string): void {
    this.compared.update((open) => (open === id ? undefined : id));
  }
}

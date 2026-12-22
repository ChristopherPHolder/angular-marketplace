import { Component, computed, inject, input, signal } from '@angular/core';
import { Specifications } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaGallery } from '@marketplace/core/media/ui';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { Listing } from '@marketplace/entities/listing/model';
import { PolicyHint } from '@marketplace/operations/moderation/util';
import { MarkedText } from '../marked-text/marked-text';

/** Everything a seller filled in, the way somebody reads it who has to decide. */
@Component({
  selector: 'operations-checked-listing',
  imports: [
    Lightbox,
    MarkedText,
    MediaGallery,
    MoneyPipe,
    Specifications,
    TextPipe,
  ],
  templateUrl: './checked-listing.html',
  styleUrl: './checked-listing.scss',
})
export class CheckedListing {
  private readonly market = inject(MarketStore);

  readonly listing = input.required<Listing>();
  readonly hints = input.required<readonly PolicyHint[]>();

  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
  protected readonly titleHints = computed(() => this.hintsFor('title'));
  protected readonly wordHints = computed(() => this.hintsFor('description'));
  protected readonly isLarge = signal(false);
  protected readonly picture = signal(0);

  /** Shows a picture over the whole screen. */
  enlarge(index = 0): void {
    if (!this.listing().pictures.length) return;
    this.picture.set(index);
    this.isLarge.set(true);
  }

  private hintsFor(field: PolicyHint['field']): readonly PolicyHint[] {
    return this.hints().filter((hint) => hint.field === field);
  }
}

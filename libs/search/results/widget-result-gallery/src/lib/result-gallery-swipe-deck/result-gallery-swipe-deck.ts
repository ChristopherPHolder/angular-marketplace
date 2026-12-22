import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingOverlayCard } from '@marketplace/entities/listing/ui';

/** One at a time: next, or have a closer look. */
@Component({
  selector: 'search-result-gallery-swipe-deck',
  imports: [Button, ListingOverlayCard, TextPipe],
  templateUrl: './result-gallery-swipe-deck.html',
  styles: `
    :host {
      display: block;
    }
    .shown {
      max-inline-size: 24rem;
      margin-inline: auto;
      padding: calc(var(--space) * 4);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
    }
    .steps {
      display: flex;
      justify-content: center;
      gap: calc(var(--space) * 3);
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class ResultGallerySwipeDeck {
  readonly listings = input.required<readonly Listing[]>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => {
    const items = this.listings();
    return items[Math.min(this.index(), items.length - 1)];
  });

  protected show(index: number): void {
    this.index.set(index);
  }
}

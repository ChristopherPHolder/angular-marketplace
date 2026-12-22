import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionCard } from '@marketplace/entities/collection/ui';
import { CollectionCarouselOptions } from '../collection-carousel-options';

/** A pile, the next ones showing behind the first. */
@Component({
  selector: 'discovery-collection-carousel-stacked',
  imports: [Button, CollectionCard, TextPipe],
  templateUrl: './collection-carousel-stacked.html',
  styles: `
    :host {
      display: block;
    }
    .stage {
      position: relative;
    }
    .shown {
      position: relative;
      z-index: 1;
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .stage::before {
      content: '';
      position: absolute;
      inset: calc(var(--space) * 3) calc(var(--space) * -3)
        calc(var(--space) * -3) calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    .steps {
      display: flex;
      justify-content: center;
      gap: calc(var(--space) * 3);
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class CollectionCarouselStacked {
  readonly options = input.required<CollectionCarouselOptions>();
  readonly collections = input.required<readonly Collection[]>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => {
    const items = this.collections();
    return items[Math.min(this.index(), items.length - 1)];
  });

  protected show(index: number): void {
    this.index.set(index);
  }
}

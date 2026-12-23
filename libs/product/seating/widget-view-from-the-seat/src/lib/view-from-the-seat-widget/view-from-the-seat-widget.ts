import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SeatingStore } from '@marketplace/product/seating/data-access';
import {
  ViewFromTheSeatOptions,
  readViewFromTheSeatOptions,
} from '../view-from-the-seat-options';
import { ViewFromTheSeatShot } from '../view-from-the-seat-shot';

/** What one sees from each part of the house. */
@Component({
  selector: 'product-view-from-the-seat-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Lightbox,
    LoadingState,
    MediaImage,
    TextPipe,
  ],
  templateUrl: './view-from-the-seat-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .strip {
      display: flex;
      gap: calc(var(--space) * 2);
      overflow-x: auto;
      scroll-snap-type: x proximity;
    }
    button {
      flex: none;
      block-size: 13rem;
      inline-size: 18rem;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
      scroll-snap-align: start;
    }
    core-media-image {
      block-size: 100%;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !shots().length))`,
  },
})
export class ViewFromTheSeatWidget {
  private readonly widget = injectWidget<ViewFromTheSeatOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SeatingStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readViewFromTheSeatOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shots = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([src = '', alt = '']): ViewFromTheSeatShot => ({ src, alt }),
        )
      : [],
  );
  protected readonly pictures = computed((): readonly Picture[] =>
    this.shots().map((shot) => ({ ...shot, width: 960, height: 720 })),
  );
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

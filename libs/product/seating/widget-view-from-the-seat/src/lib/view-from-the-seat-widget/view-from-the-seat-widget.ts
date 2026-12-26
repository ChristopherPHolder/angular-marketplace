import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { SeatingStore } from '@marketplace/product/seating/data-access';
import {
  ViewFromTheSeatOptions,
  readViewFromTheSeatOptions,
} from '../view-from-the-seat-options';
import { ViewFromTheSeatShot } from '../view-from-the-seat-shot';

/** What one sees from each part of the house. */
@Component({
  selector: 'product-view-from-the-seat-widget',
  imports: [Lightbox, MediaImage, TextPipe, WidgetFrame],
  templateUrl: './view-from-the-seat-widget.html',
  styles: `
    :host {
      display: block;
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

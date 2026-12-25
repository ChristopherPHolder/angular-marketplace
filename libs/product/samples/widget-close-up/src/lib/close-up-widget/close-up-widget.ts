import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import { CloseUpOptions, readCloseUpOptions } from '../close-up-options';
import { CloseUpShot } from '../close-up-shot';

/** The details up close, with every mark. */
@Component({
  selector: 'product-close-up-widget',
  imports: [Lightbox, MediaImage, TextPipe, WidgetFrame],
  templateUrl: './close-up-widget.html',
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
export class CloseUpWidget {
  private readonly widget = injectWidget<CloseUpOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SamplesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readCloseUpOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shots = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([src = '', alt = '']): CloseUpShot => ({ src, alt }),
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

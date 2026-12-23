import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import { ExampleGalleryMosaic } from '../example-gallery-mosaic/example-gallery-mosaic';
import {
  ExampleGalleryOptions,
  readExampleGalleryOptions,
} from '../example-gallery-options';
import { ExampleGalleryShot } from '../example-gallery-shot';
import { ExampleGalleryStrip } from '../example-gallery-strip/example-gallery-strip';

/** What others have made with it. */
@Component({
  selector: 'product-example-gallery-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ExampleGalleryMosaic,
    ExampleGalleryStrip,
    Lightbox,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './example-gallery-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !shots().length))`,
  },
})
export class ExampleGalleryWidget {
  private readonly widget = injectWidget<ExampleGalleryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SamplesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'strip';
  protected readonly options = readExampleGalleryOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shots = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([src = '', alt = '']): ExampleGalleryShot => ({ src, alt }),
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

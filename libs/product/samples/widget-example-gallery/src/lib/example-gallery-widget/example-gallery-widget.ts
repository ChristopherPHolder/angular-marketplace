import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { PictureMosaic, PictureStrip } from '@marketplace/core/media/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import {
  ExampleGalleryOptions,
  readExampleGalleryOptions,
} from '../example-gallery-options';
import { ExampleGalleryShot } from '../example-gallery-shot';

/** What others have made with it. */
@Component({
  selector: 'product-example-gallery-widget',
  imports: [Lightbox, PictureMosaic, PictureStrip, TextPipe, WidgetFrame],
  templateUrl: './example-gallery-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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

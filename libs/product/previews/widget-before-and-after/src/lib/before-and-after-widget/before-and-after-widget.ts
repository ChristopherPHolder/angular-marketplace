import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { PictureMosaic, PictureStrip } from '@marketplace/core/media/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import {
  BeforeAndAfterOptions,
  readBeforeAndAfterOptions,
} from '../before-and-after-options';
import { BeforeAndAfterShot } from '../before-and-after-shot';

/** What it looked like before and after the work on it. */
@Component({
  selector: 'product-before-and-after-widget',
  imports: [Lightbox, PictureMosaic, PictureStrip, TextPipe, WidgetFrame],
  templateUrl: './before-and-after-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BeforeAndAfterWidget {
  private readonly widget = injectWidget<BeforeAndAfterOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreviewsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'strip';
  protected readonly options = readBeforeAndAfterOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shots = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([src = '', alt = '']): BeforeAndAfterShot => ({ src, alt }),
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

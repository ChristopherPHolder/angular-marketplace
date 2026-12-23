import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import { BeforeAndAfterMosaic } from '../before-and-after-mosaic/before-and-after-mosaic';
import {
  BeforeAndAfterOptions,
  readBeforeAndAfterOptions,
} from '../before-and-after-options';
import { BeforeAndAfterShot } from '../before-and-after-shot';
import { BeforeAndAfterStrip } from '../before-and-after-strip/before-and-after-strip';

/** What it looked like before and after the work on it. */
@Component({
  selector: 'product-before-and-after-widget',
  imports: [
    BeforeAndAfterMosaic,
    BeforeAndAfterStrip,
    EmptyState,
    ErrorMessage,
    Lightbox,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './before-and-after-widget.html',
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

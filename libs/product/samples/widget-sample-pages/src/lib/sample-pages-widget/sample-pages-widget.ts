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
import { SamplePagesMosaic } from '../sample-pages-mosaic/sample-pages-mosaic';
import {
  SamplePagesOptions,
  readSamplePagesOptions,
} from '../sample-pages-options';
import { SamplePagesShot } from '../sample-pages-shot';
import { SamplePagesStrip } from '../sample-pages-strip/sample-pages-strip';

/** A few pages to leaf through. */
@Component({
  selector: 'product-sample-pages-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Lightbox,
    LoadingState,
    SamplePagesMosaic,
    SamplePagesStrip,
    TextPipe,
  ],
  templateUrl: './sample-pages-widget.html',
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
export class SamplePagesWidget {
  private readonly widget = injectWidget<SamplePagesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SamplesStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'strip';
  protected readonly options = readSamplePagesOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly shots = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([src = '', alt = '']): SamplePagesShot => ({ src, alt }),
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

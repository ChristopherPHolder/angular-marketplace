import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { View360AllSides } from '../view360-all-sides/view360-all-sides';
import { View360Compact } from '../view360-compact/view360-compact';
import { View360Drag } from '../view360-drag/view360-drag';
import { View360Full } from '../view360-full/view360-full';
import { View360Options, readView360Options } from '../view360-options';
import { View360Skeleton } from '../view360-skeleton/view360-skeleton';
import { View360Slider } from '../view360-slider/view360-slider';

/** Turns the thing around, picture by picture. */
@Component({
  selector: 'listing-view360-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    TextPipe,
    View360AllSides,
    View360Compact,
    View360Drag,
    View360Full,
    View360Skeleton,
    View360Slider,
  ],
  templateUrl: './view360-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !pictures().length))`,
  },
})
export class View360Widget {
  private readonly widget = injectWidget<View360Options>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MediaStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readView360Options(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly pictures = computed((): readonly Picture[] =>
    this.listing.hasValue() ? (this.listing.value()?.pictures ?? []) : [],
  );
}

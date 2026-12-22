import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { BagStore } from '@marketplace/purchase/bag/data-access';
import { SavedForLaterCarousel } from '../saved-for-later-carousel/saved-for-later-carousel';
import {
  SavedForLaterOptions,
  readSavedForLaterOptions,
} from '../saved-for-later-options';
import { SavedForLaterRows } from '../saved-for-later-rows/saved-for-later-rows';
import { SavedForLaterSkeleton } from '../saved-for-later-skeleton/saved-for-later-skeleton';

/** What somebody took out of the bag to think about. */
@Component({
  selector: 'purchase-saved-for-later-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SavedForLaterCarousel,
    SavedForLaterRows,
    SavedForLaterSkeleton,
    TextPipe,
  ],
  templateUrl: './saved-for-later-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !shown().length))`,
  },
})
export class SavedForLaterWidget {
  private readonly widget = injectWidget<SavedForLaterOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BagStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readSavedForLaterOptions(this.widget.options);
  protected readonly listings = this.store.savedForLater();
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : []).slice(
      0,
      this.options.count,
    ),
  );
}

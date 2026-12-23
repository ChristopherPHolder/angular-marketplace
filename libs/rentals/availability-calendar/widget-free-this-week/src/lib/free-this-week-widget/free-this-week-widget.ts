import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetCard } from '@marketplace/entities/asset/ui';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import {
  FreeThisWeekOptions,
  readFreeThisWeekOptions,
} from '../free-this-week-options';

/** Assets that can still be had. */
@Component({
  selector: 'rentals-free-this-week-widget',
  imports: [
    Arrangement,
    AssetCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './free-this-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class FreeThisWeekWidget {
  private readonly widget = injectWidget<FreeThisWeekOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityCalendarStore);
  protected readonly options = readFreeThisWeekOptions(this.widget.options);
  protected readonly assets = this.store.assets(() => ({
    sort: 'name',
    filters: { status: 'available' },
    pageSize: this.options.count,
  }));
}

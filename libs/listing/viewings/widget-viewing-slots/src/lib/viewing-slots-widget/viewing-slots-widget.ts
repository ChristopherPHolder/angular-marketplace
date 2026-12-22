import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { ViewingSlotsCompact } from '../viewing-slots-compact/viewing-slots-compact';
import { ViewingSlotsDay, ViewingSlotsMoment } from '../viewing-slots-day';
import { ViewingSlotsFull } from '../viewing-slots-full/viewing-slots-full';
import { ViewingSlotsList } from '../viewing-slots-list/viewing-slots-list';
import { ViewingSlotsNextFree } from '../viewing-slots-next-free/viewing-slots-next-free';
import {
  ViewingSlotsOptions,
  readViewingSlotsOptions,
} from '../viewing-slots-options';
import { ViewingSlotsRow } from '../viewing-slots-row';
import { ViewingSlotsSkeleton } from '../viewing-slots-skeleton/viewing-slots-skeleton';
import { ViewingSlotsWeek } from '../viewing-slots-week/viewing-slots-week';

/** When the seller has time to show it. */
@Component({
  selector: 'listing-viewing-slots-widget',
  imports: [
    Button,
    DatePipe,
    EmptyState,
    ErrorMessage,
    MarketLink,
    TextPipe,
    ViewingSlotsCompact,
    ViewingSlotsFull,
    ViewingSlotsList,
    ViewingSlotsNextFree,
    ViewingSlotsSkeleton,
    ViewingSlotsWeek,
  ],
  templateUrl: './viewing-slots-widget.html',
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
    .chosen {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: calc(var(--space) * 4) 0 0;
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 10%,
        var(--color-surface)
      );
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class ViewingSlotsWidget {
  private readonly widget = injectWidget<ViewingSlotsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ViewingsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readViewingSlotsOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([day = '', times = '']): ViewingSlotsRow => ({ day, times }),
        )
      : [],
  );
  protected readonly days = computed((): readonly ViewingSlotsDay[] =>
    this.rows().map(({ day, times }) => ({
      day,
      times: times
        .split(';')
        .map((time) => time.trim())
        .filter(Boolean),
    })),
  );
  protected readonly moment = signal<ViewingSlotsMoment | undefined>(undefined);
}

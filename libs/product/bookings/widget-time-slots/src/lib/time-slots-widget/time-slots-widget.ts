import { Component, computed, inject, signal } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { BookingsStore } from '@marketplace/product/bookings/data-access';
import { TimeSlotsDay, TimeSlotsMoment } from '../time-slots-day';
import { TimeSlotsOptions, readTimeSlotsOptions } from '../time-slots-options';
import { TimeSlotsRow } from '../time-slots-row';

/** Free times to come by or to be served. */
@Component({
  selector: 'product-time-slots-widget',
  imports: [Button, DatePipe, MarketLink, TextPipe, WidgetFrame],
  templateUrl: './time-slots-widget.html',
  styles: `
    :host {
      display: block;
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
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
      gap: calc(var(--space) * 4) calc(var(--space) * 3);
    }
    li {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 2);
    }
    time {
      font-weight: 600;
      text-align: center;
    }
    small {
      color: var(--color-text-muted);
      text-align: center;
    }
  `,
})
export class TimeSlotsWidget {
  private readonly widget = injectWidget<TimeSlotsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BookingsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readTimeSlotsOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([day = '', times = '']): TimeSlotsRow => ({ day, times }),
        )
      : [],
  );
  protected readonly days = computed((): readonly TimeSlotsDay[] =>
    this.rows().map(({ day, times }) => ({
      day,
      times: times
        .split(';')
        .map((time) => time.trim())
        .filter(Boolean),
    })),
  );
  protected readonly moment = signal<TimeSlotsMoment | undefined>(undefined);
  protected isPicked(day: string, time: string): boolean {
    const moment = this.moment();
    return moment?.day === day && moment.time === time;
  }
}

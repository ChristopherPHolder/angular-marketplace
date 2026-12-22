import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { ViewingReminderCard } from '../viewing-reminder-card/viewing-reminder-card';
import { ViewingReminderCompact } from '../viewing-reminder-compact/viewing-reminder-compact';
import { ViewingReminderFull } from '../viewing-reminder-full/viewing-reminder-full';
import { ViewingReminderOneLine } from '../viewing-reminder-one-line/viewing-reminder-one-line';
import {
  ViewingReminderOptions,
  readViewingReminderOptions,
} from '../viewing-reminder-options';
import { ViewingReminderSkeleton } from '../viewing-reminder-skeleton/viewing-reminder-skeleton';
import { ViewingReminderWay } from '../viewing-reminder-way/viewing-reminder-way';

/** Somebody’s next viewing: when, where and what to bring. */
@Component({
  selector: 'listing-viewing-reminder-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    TextPipe,
    ViewingReminderCard,
    ViewingReminderCompact,
    ViewingReminderFull,
    ViewingReminderOneLine,
    ViewingReminderSkeleton,
    ViewingReminderWay,
  ],
  templateUrl: './viewing-reminder-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class ViewingReminderWidget {
  private readonly widget = injectWidget<ViewingReminderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ViewingsStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readViewingReminderOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { kind: 'viewing' },
    pageSize: 1,
  }));
}
